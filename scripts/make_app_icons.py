"""PNG-App-Icons (192/512) für Android aus der Plektrum-Form zeichnen. Aufruf: python3 scripts/make_app_icons.py"""
from PIL import Image, ImageDraw

BG, GREY, ORANGE = (245, 241, 232), (58, 56, 56), (248, 104, 3)
PICK = [((100, 234), (82, 234), (10, 132), (4, 78)), ((4, 78), (-1, 30), (40, 2), (100, 2)),
        ((100, 2), (160, 2), (201, 30), (196, 78)), ((196, 78), (190, 132), (118, 234), (100, 234))]
SWOOSH = ((48, 150), (88, 132), (126, 100), (152, 58))


def bez(p0, p1, p2, p3, n=60):
    return [tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d for a, b, c, d in zip(p0, p1, p2, p3))
            for t in (i / n for i in range(n + 1))]


def stroke(draw, pts, w, fill):
    for a, b in zip(pts, pts[1:]):
        draw.line([a, b], fill=fill, width=int(w))
    for x, y in pts:
        draw.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=fill)


for size in (192, 512):
    S = size * 4
    img = Image.new('RGB', (S, S), BG)
    d = ImageDraw.Draw(img)
    k = S * 0.56 / 236  # Plektrum füllt gut die Hälfte (sicher für runde Masken)
    ox, oy = (S - 200 * k) / 2, (S - 236 * k) / 2
    tr = lambda p: (ox + p[0] * k, oy + p[1] * k)
    outline = [tr(p) for seg in PICK for p in bez(*seg)]
    d.polygon(outline, fill=GREY)
    sw = [tr(p) for p in bez(*SWOOSH)]
    stroke(d, sw, 52 * k, BG)
    # Lücke nur innerhalb des Plektrums: außen wieder Hintergrund ist ohnehin BG
    stroke(d, sw, 24 * k, ORANGE)
    img.resize((size, size), Image.LANCZOS).save(f'public/icon-{size}.png')
    print('icon', size)
