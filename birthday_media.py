"""Original arcade-themed birthday artwork and virtual rewards."""
import colorsys
import io
import math
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

MEME_STARTS = [
    "Когда у тебя день рождения", "Когда рандомы наконец-то не слили",
    "Когда выпал легендарный Starr Drop", "Когда апнул новый ранг",
    "Когда команда собралась вовремя", "Когда сделал камбэк",
    "Когда катка закончилась победой", "Когда торт оказался больше сейфа",
    "Когда друзья устроили сюрприз", "Когда сегодня никаких минус кубков",
    "Когда план на день — отдыхать", "Когда ульта заряжена",
    "Когда праздник только начинается", "Когда весь чат поздравляет",
    "Когда поймал идеальный тайминг", "Когда выходной совпал с праздником",
    "Когда настроение на максимуме", "Когда удача на твоей стороне",
    "Когда победная серия продолжается", "Когда прибавился ещё один уровень",
]
MEME_ENDS = [
    "Настроение: легендарное!", "Тильт отключён до завтра.",
    "Сегодня только победы!", "Это заслуженный бафф.",
    "Праздничный режим активирован.", "Плюс сто к хорошему настроению.",
    "Торт важнее кубков.", "Вот это настоящий ап!",
    "Команда одобряет.", "Уровень счастья: максимум.",
]
REWARD_TYPES = [
    "к удаче", "к настроению", "к командному духу", "к терпению",
    "к реакции", "к позитиву", "к уверенности", "к энергии",
    "к праздничному везению", "к красивым камбэкам",
]
RARITIES = [
    ("Редкий", 50, 1, "#65db65"),
    ("Сверхредкий", 28, 2, "#55baff"),
    ("Эпический", 15, 3, "#be79ff"),
    ("Мифический", 5, 4, "#ff6d82"),
    ("Легендарный", 2, 5, "#ffcf49"),
]
DROP_FILES = dict(zip([r[0] for r in RARITIES], ["rare.png", "super_rare.png", "epic.png", "mythic.png", "legendary.png"]))
ASSETS = Path(__file__).resolve().parent / "assets" / "starr_drops"

def drop_art(rarity):
    with Image.open(ASSETS / DROP_FILES[rarity]) as source:
        art = source.convert("RGB")
    return art

FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")

def font(size, bold=True):
    return ImageFont.truetype(str(FONT_DIR / ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")), size)

def palette():
    hue = random.randrange(30) / 30
    def rgb(h, s, v):
        return tuple(int(c * 255) for c in colorsys.hsv_to_rgb(h % 1, s, v))
    return rgb(hue, .65, .25), rgb(hue + .09, .72, .62), rgb(hue + .48, .55, 1)

def star(draw, x, y, radius, color):
    points = []
    for i in range(10):
        a = i * math.pi / 5 - math.pi / 2
        r = radius if i % 2 == 0 else radius * .48
        points.append((x + math.cos(a) * r, y + math.sin(a) * r))
    draw.polygon(points, fill=color, outline="#18213a", width=5)

def text_center(draw, text, y, size, width=900, color="white"):
    # Split long text without cropping it.
    words = text.split()
    f = font(size)
    while size > 20 and any(draw.textlength(w, font=f) > width for w in words):
        size -= 2
        f = font(size)
    lines = []
    line = ""
    for word in words:
        trial = (line + " " + word).strip()
        if line and draw.textlength(trial, font=f) > width:
            lines.append(line)
            line = word
        else:
            line = trial
    if line:
        lines.append(line)
    for line in lines:
        draw.text((500, y), line, font=f, fill=color, anchor="mt", stroke_width=2, stroke_fill="#192036")
        y += size + 8
    return y

def artwork(person, meme=False):
    bg, mid, accent = palette()
    img = Image.new("RGB", (1000, 1000), bg)
    d = ImageDraw.Draw(img)
    for y in range(1000):
        t = y / 999
        d.line((0, y, 1000, y), fill=tuple(int(a + (b-a)*t) for a,b in zip(bg,mid)))
    for _ in range(80):
        x, y = random.randrange(1000), random.randrange(1000)
        c = random.choice([accent, "#ffd866", "#ffffff", "#ff76a7"])
        if random.randrange(3) == 0:
            star(d, x, y, random.randrange(8, 24), c)
        else:
            d.line((x,y,x+12,y+22), fill=c, width=5)
    d.rounded_rectangle((45,45,955,955), radius=46, outline=accent, width=6)
    d.rounded_rectangle((72,75,928,925), radius=40, fill=bg)
    name = person.get("display_name") or person.get("username") or "Именинник"
    if meme:
        text_center(d, random.choice(MEME_STARTS), 110, 48, 810)
    else:
        text_center(d, "С ДНЁМ РОЖДЕНИЯ!", 110, 54, 810)
    art = drop_art(random.choice(list(DROP_FILES)))
    art.thumbnail((610, 490), Image.Resampling.LANCZOS)
    img.paste(art, ((1000-art.width)//2, 220))
    text_center(d, name, 730, 64, 810)
    if meme:
        text_center(d, random.choice(MEME_ENDS), 815, 30, 810)
    else:
        text_center(d, "НОВЫЙ УРОВЕНЬ ОТКРЫТ!", 815, 36, 810)
    output = io.BytesIO()
    img.save(output, format="PNG", optimize=True)
    output.seek(0)
    return output

def virtual_drop():
    rarity, _, multiplier, _ = random.choices(RARITIES, weights=[r[1] for r in RARITIES], k=1)[0]
    amount = random.choice(range(100, 1100, 100)) * multiplier
    return rarity, f"+{amount} {random.choice(REWARD_TYPES)}"

def choose_video(root):
    folder = root / "videos"
    candidates = sorted(p for p in folder.glob("*.mp4") if p.is_file())
    original = root / "birthday.mp4"
    if original.is_file():
        candidates.append(original)
    return random.choice(candidates) if candidates else None
