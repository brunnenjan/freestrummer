"""PNG-App-Icons (192/512, Apple 180) für Home-Bildschirm aus der Plektrum-Form. Aufruf: python3 scripts/make_app_icons.py"""
from PIL import Image, ImageDraw

BG, DARK, ORANGE = (255, 255, 255), (28, 28, 28), (255, 122, 0)
PICK = [((100, 234), (80, 234), (8, 130), (3, 74)), ((3, 74), (-1, 28), (38, 2), (100, 2)),
        ((100, 2), (162, 2), (201, 28), (197, 74)), ((197, 74), (192, 130), (120, 234), (100, 234))]
WAVE = [((-10, 150), (28, 168), (62, 168), (96, 146)), ((96, 146), (130, 124), (158, 96), (212, 90))]


def bez(p0, p1, p2, p3, n=400):
    return [tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d for a, b, c, d in zip(p0, p1, p2, p3))
            for t in (i / n for i in range(n + 1))]


def path(segs, tr):
    return [tr(p) for seg in segs for p in bez(*seg)]


for size, name in ((192, 'icon-192.png'), (512, 'icon-512.png'), (180, 'apple-touch-icon.png')):
    S = size * 4
    k = S * 0.58 / 236  # Plektrum füllt gut die Hälfte (sicher für runde Masken)
    ox, oy = (S - 200 * k) / 2, (S - 236 * k) / 2
    tr = lambda p: (ox + p[0] * k, oy + p[1] * k)

    mask = Image.new('L', (S, S), 0)
    ImageDraw.Draw(mask).polygon(path(PICK, tr), fill=255)
    art = Image.new('RGB', (S, S), ORANGE)
    d = ImageDraw.Draw(art)
    wave = path(WAVE, tr)
    d.polygon(wave + [tr((212, -10)), tr((-10, -10))], fill=DARK)
    r = 7.5 * k
    for x, y in wave:  # dichte Punkte = saubere runde Lücke
        d.ellipse([x - r, y - r, x + r, y + r], fill=BG)

    img = Image.new('RGB', (S, S), BG)
    img.paste(art, (0, 0), mask)
    img.resize((size, size), Image.LANCZOS).save(f'public/{name}')
    print('  public/' + name)
