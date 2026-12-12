import json
import random
import html
import os
from pathlib import Path
from datetime import datetime
import requests
import pytz

ROOT = Path(__file__).resolve().parent
FLAG_FILE = ROOT / 'sent_today.flag'

def read_state():
    try:
        raw = FLAG_FILE.read_text(encoding='utf-8').strip()
        if raw.startswith('{'):
            state = json.loads(raw)
            if isinstance(state, dict):
                return state
        return {'date': raw, 'used_greetings': []}
    except (OSError, ValueError):
        return {'date': '', 'used_greetings': []}

def is_already_sent(date_str):
    return read_state().get('date') == date_str

def mark_as_sent(date_str, used=None):
    state = read_state()
    state['date'] = date_str
    if used is not None:
        state['used_greetings'] = used
    temp = FLAG_FILE.with_suffix('.tmp')
    temp.write_text(json.dumps(state, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    temp.replace(FLAG_FILE)

def cloud_api(path, payload=None):
    url = os.environ.get('BIRTHDAY_API_URL', '').rstrip('/')
    secret = os.environ.get('BIRTHDAY_API_SECRET', '')
    if not url or not secret:
        return None
    if not url.startswith('https://'):
        raise ValueError('Cloudflare URL must use HTTPS')
    response = requests.request('GET' if payload is None else 'POST', url + path,
                                headers={'Authorization': 'Bearer ' + secret}, json=payload, timeout=15)
    response.raise_for_status()
    return response.json()

def get_today_birthdays():
    now = datetime.now(pytz.timezone('Asia/Tashkent'))
    date_str = now.strftime('%Y-%m-%d')
    if is_already_sent(date_str):
        return None, None
    data = cloud_api('/api/birthdays')
    if data is None:
        data = json.loads((ROOT / 'birthdays.json').read_text(encoding='utf-8'))
    return [p for p in data['birthdays'] if p['day'] == now.day and p['month'] == now.month], date_str

def format_mention(person):
    name = person.get('display_name')
    username = person.get('username')
    if username:
        mention = '@' + username.lstrip('@')
        return f"{name} ({mention})" if name else mention
    return name or 'именинник'

def choose_greeting():
    greetings = json.loads((ROOT / 'congratulations.json').read_text(encoding='utf-8'))
    if not isinstance(greetings, list) or not greetings or not all(isinstance(p, str) and p.strip() for p in greetings):
        raise ValueError('Некорректный список поздравлений')
    used = set(read_state().get('used_greetings', []))
    available = [p for p in greetings if p not in used]
    if not available:
        used.clear()
        available = greetings
    selected = random.choice(available)
    used.add(selected)
    return selected, sorted(used)

def telegram(session, token, method, **kwargs):
    response = session.post(f'https://api.telegram.org/bot{token}/{method}', timeout=(10, 90), **kwargs)
    if not response.ok or not response.json().get('ok'):
        raise RuntimeError(f'Telegram {method}: HTTP {response.status_code}')
    return response.json()

def optional(label, action):
    try:
        action()
        print(f'✅ {label}')
    except Exception as exc:
        # Never log a request URL containing the bot token.
        print(f'⚠️ {label}: {type(exc).__name__}')

def send_telegram_message(birthdays_list, date_str):
    if not birthdays_list:
        mark_as_sent(date_str)
        return
    token = os.environ.get('TELEGRAM_BOT_TOKEN')
    chat_id = os.environ.get('CHAT_ID')
    if not token or not chat_id:
        raise RuntimeError('Telegram configuration missing')
    greeting, used = choose_greeting()
    names = [html.escape(format_mention(p)) for p in birthdays_list]
    if len(names) == 1:
        header = f'🎉 Сегодня день рождения у {names[0]}!'
    else:
        header = '🎉 Сегодня празднуют день рождения: ' + ', '.join(names) + '!'
    msg = f'{header}\n\n{html.escape(greeting)} 🎂'
    with requests.Session() as session:
        telegram(session, token, 'sendMessage', json={'chat_id': chat_id, 'text': msg, 'parse_mode': 'HTML'})
        # The greeting must not be repeated if an optional attachment fails.
        mark_as_sent(date_str, used)
        print('✅ Поздравление отправлено')
        optional('Статистика Cloudflare', lambda: cloud_api('/api/congratulations', {'date': date_str, 'people': len(birthdays_list)}))
        def send_video():
            candidates = sorted((ROOT / 'videos').glob('*.mp4'))
            original = ROOT / 'birthday.mp4'
            if original.is_file():
                candidates.append(original)
            if not candidates:
                raise FileNotFoundError('No birthday videos')
            with random.choice(candidates).open('rb') as video:
                telegram(session, token, 'sendVideo', data={'chat_id': chat_id, 'supports_streaming': 'true'}, files={'video': ('birthday.mp4', video, 'video/mp4')})
        optional('Видео', send_video)
        # Import artwork only after sending the original greeting and video.
        try:
            from birthday_media import artwork, virtual_drop, drop_art
        except ImportError:
            print('⚠️ Pillow или модуль оформления недоступны')
            return
        for person in birthdays_list:
            def send_art(meme=False):
                with artwork(person, meme=meme) as image:
                    telegram(session, token, 'sendPhoto', data={'chat_id': chat_id}, files={'photo': ('meme.png' if meme else 'card.png', image, 'image/png')})
            optional('Персональная открытка', send_art)
            optional('Мем', lambda: send_art(meme=True))
            def send_drop():
                rarity, reward = virtual_drop()
                text = f'⭐ Праздничный Starr Drop для {format_mention(person)}!\n\n{rarity}: {reward}\n\nВиртуальный шуточный подарок, не игровой предмет.'
                try:
                    import io
                    with drop_art(rarity) as art, io.BytesIO() as image:
                        art.save(image, format='PNG')
                        image.seek(0)
                        telegram(session, token, 'sendPhoto', data={'chat_id': chat_id, 'caption': text}, files={'photo': ('starr_drop.png', image, 'image/png')})
                except FileNotFoundError:
                    telegram(session, token, 'sendMessage', json={'chat_id': chat_id, 'text': text})
            optional('Starr Drop', send_drop)

if __name__ == '__main__':
    try:
        birthdays, date_str = get_today_birthdays()
        if birthdays is not None:
            send_telegram_message(birthdays, date_str)
    except Exception as exc:
        print(f'❌ Ошибка: {type(exc).__name__}')
        raise SystemExit(1)
