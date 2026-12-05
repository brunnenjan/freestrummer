import sys, os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONT = os.path.expanduser('~/Library/Fonts/Montserrat-Italic-VariableFont_wght.ttf')
OUT, SRC = sys.argv[1], sys.argv[2]
GREY, ORANGE, WHITE = '#3a3838', '#f86803', '#ffffff'

font = instancer.instantiateVariableFont(TTFont(FONT), {'wght': 800})
gs = font.getGlyphSet()
cmap = font.getBestCmap()
upm = font['head'].unitsPerEm
CAP = font['OS/2'].sCapHeight / upm


def text_path(text, x, baseline, size):
    """Text als SVG-Pfad; gibt (d, Breite, xmin, xmax) zurück"""
    s = size / upm
    pen, bp = SVGPathPen(gs), BoundsPen(gs)
    cx = 0
    for ch in text:
        g = cmap[ord(ch)]
        t = (s, 0, 0, -s, x + cx * s, baseline)
        gs[g].draw(TransformPen(pen, t))
        gs[g].draw(TransformPen(bp, t))
        cx += gs[g].width
    return pen.getCommands(), cx * s, bp.bounds[0], bp.bounds[2]


# Plektrum in einer 200 x 236 Box: schlicht, ein Anschlag-Strich
PICK = 'M100 234 C82 234 10 132 4 78 C-1 30 40 2 100 2 C160 2 201 30 196 78 C190 132 118 234 100 234 Z'
SWOOSH = 'M48 150 C88 132 126 100 152 58'


def icon(x, y, h, body, uid):
    k = h / 236
    return f'''<g transform="translate({x:.1f} {y:.1f}) scale({k:.4f})">
<mask id="{uid}" maskUnits="userSpaceOnUse" x="-10" y="-10" width="220" height="256"><rect x="-10" y="-10" width="220" height="256" fill="#fff"/><path d="{SWOOSH}" stroke="#000" stroke-width="52" stroke-linecap="round" fill="none"/></mask>
<path d="{PICK}" fill="{body}" mask="url(#{uid})"/>
<path d="{SWOOSH}" stroke="{ORANGE}" stroke-width="24" stroke-linecap="round" fill="none"/>
</g>'''


def svg(w, h, inner):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" role="img" aria-label="Freestrummer"><title>Freestrummer</title>\n{inner}\n</svg>\n'


def write(path, content):
    with open(path, 'w') as f:
        f.write(content)


for variant, ink in (('', GREY), ('-white', WHITE), ('-current', 'currentColor')):
    out = SRC if variant == '-current' else OUT

    # Gestapelt: Icon so hoch wie Großbuchstabe oben bis Grundlinie unten
    size = 120
    cap = CAP * size
    b1 = cap
    b2 = b1 + size * 0.98
    d1, w1, x1, _ = text_path('Free', 0, b1, size)
    d2, w2, x2, r2 = text_path('strummer', 0, b2, size)
    left = min(x1, x2)
    ih = b2
    iw = ih * 200 / 236
    ix = r2 + size * 0.28
    inner = f'<g transform="translate({-left:.1f} 0)"><path d="{d1}" fill="{ORANGE}"/>\n<path d="{d2}" fill="{ink}"/>\n' + icon(ix, 0, ih, ink, 's' + variant) + '</g>'
    if variant != '-current':
        write(f'{out}/freestrummer-logo{variant}.svg', svg(ix + iw - left + 1, ih + 1, inner))

    # Einzeilig: Icon links, mittig zur Großbuchstabenhöhe
    size = 100
    cap = CAP * size
    ih = cap * 1.7
    iw = ih * 200 / 236
    pad = (ih - cap) / 2
    base = pad + cap
    tx = iw + size * 0.22
    dA, wA, xa, _ = text_path('Free', tx, base, size)
    dB, wB, _, rb = text_path('strummer', tx + wA, base, size)
    inner = icon(0, 0, ih, ink, 'h' + variant) + f'\n<path d="{dA}" fill="{ORANGE}"/>\n<path d="{dB}" fill="{ink}"/>'
    write(f'{out}/freestrummer-logo-horizontal{variant}.svg', svg(rb + 1, ih + 1, inner))

    # Nur Icon
    write(f'{out}/freestrummer-icon{variant}.svg', svg(201, 237, icon(0, 0, 236, ink, 'i' + variant)))
