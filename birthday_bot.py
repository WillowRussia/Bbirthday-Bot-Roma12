import json
import random
import html
import os
import requests
from datetime import datetime
import pytz

FLAG_FILE = 'sent_today.flag'

def get_session():
    session = requests.Session()
    session.timeout = 10
    return session

def is_already_sent(tashkent_date_str):
    """Читает флаг из репозитория"""
    if not os.path.exists(FLAG_FILE):
        return False
    
    try:
        with open(FLAG_FILE, 'r') as f:
            saved_date = f.read().strip()
        return saved_date == tashkent_date_str
    except Exception:
        return False

def mark_as_sent(tashkent_date_str):
    """Записывает дату в локальный файл (потом закоммитится в YAML)"""
    with open(FLAG_FILE, 'w') as f:
        f.write(tashkent_date_str)
    print(f"💾 Создан/обновлен файл статуса: {tashkent_date_str}")

def get_today_birthdays():
    tz_tashkent = pytz.timezone('Asia/Tashkent')
    now_tashkent = datetime.now(tz_tashkent)
    
    current_day = now_tashkent.day
    current_month = now_tashkent.month
    date_str = now_tashkent.strftime('%Y-%m-%d')
    
    print(f"🕰️ Время в Ташкенте: {now_tashkent.strftime('%Y-%m-%d %H:%M:%S')}")

    # Проверка дублей через Git-файл
    if is_already_sent(date_str):
        print("✅ Поздравления уже были отправлены сегодня. Пропускаем.")
        return None, None

    with open('birthdays.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    birthdays = [p for p in data['birthdays'] 
                 if p['day'] == current_day and p['month'] == current_month]
    
    return birthdays, date_str

def format_mention(person):
    name = person.get('display_name')
    username = person.get('username')
    if username:
        mention = '@' + username.lstrip('@')
        return f"{name} ({mention})" if name else mention
    return name or 'именинник'

def send_telegram_message(birthdays_list, date_str):
    bot_token = os.environ.get('TELEGRAM_BOT_TOKEN')
    chat_id = os.environ.get('CHAT_ID')
    
    if not birthdays_list:
        print("ℹ️ Сегодня нет именинников")
        # Всё равно ставим метку, чтобы не проверять повторно
        mark_as_sent(date_str)
        return
    
    mentions = [format_mention(p) for p in birthdays_list]
    
    greetings_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'congratulations.json')
    with open(greetings_path, 'r', encoding='utf-8') as f:
        greetings = json.load(f)
    if not isinstance(greetings, list) or not greetings or not all(isinstance(p, str) and p.strip() for p in greetings):
        raise ValueError("Некорректный список поздравлений")
    greeting = html.escape(random.choice(greetings))
    mentions = [html.escape(mention) for mention in mentions]

    if len(mentions) == 1:
        header = f"🎉 Сегодня день рождения у {mentions[0]}!"
    elif len(mentions) == 2:
        header = f"🎉 Дни рождения у {mentions[0]} и {mentions[1]}!"
    else:
        names = ", ".join(mentions[:-1]) + f" и {mentions[-1]}"
        header = f"🎉 Дни рождения у: {names}!"
    msg = f"{header}\n\n{greeting} 🎂"

    url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
    payload = {'chat_id': chat_id, 'text': msg, 'parse_mode': 'HTML'}
    
    try:
        response = get_session().post(url, json=payload, timeout=10)
        if response.status_code == 200:
            print("✅ Сообщение отправлено!")
            mark_as_sent(date_str) # Не повторяем уже отправленное поздравление
            video_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'birthday.mp4')
            if not os.path.isfile(video_path):
                print("⚠️ Файл birthday.mp4 отсутствует")
                return
            try:
                with open(video_path, 'rb') as video:
                    video_response = get_session().post(
                        f"https://api.telegram.org/bot{bot_token}/sendVideo",
                        data={'chat_id': chat_id, 'supports_streaming': 'true'},
                        files={'video': ('birthday.mp4', video, 'video/mp4')},
                        timeout=(10, 90)
                    )
                if video_response.ok and video_response.json().get('ok'):
                    print("✅ Видео отправлено!")
                else:
                    print(f"❌ Ошибка отправки видео: {video_response.status_code}")
            except (OSError, requests.RequestException, ValueError):
                print("❌ Не удалось отправить видео")
        else:
            print(f"❌ Ошибка Telegram API: {response.status_code}")
    except Exception as e:
        print(f"❌ Ошибка сети: {e}")

if __name__ == '__main__':
    try:
        birthdays, date_str = get_today_birthdays()
        if birthdays is not None:
            send_telegram_message(birthdays, date_str)
    except Exception as e:
        print(f"💥 Критическая ошибка: {e}")