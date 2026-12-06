"""FreeStrummer-Logo als SVG erzeugen (Schrift als Pfade, keine Webfonts nötig).

Aufruf: python3 scripts/make_logo.py
Braucht Montserrat (OFL) unter ~/Library/Fonts und fontTools.
Schreibt public/brand/*.svg (für Druck/Weitergabe) und src/assets/*-current.svg (Header, folgt der Textfarbe).
"""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT = os.path.expanduser('~/Library/Fonts/Montserrat-VariableFont_wght.ttf')
DARK, ORANGE, GREY, LINE, WHITE = '#1c1c1c', '#ff7a00', '#7a7a7a', '#9a9a9a', '#ffffff'

_fonts = {}


def font(w):
    if w not in _fonts:
        f = instancer.instantiateVariableFont(TTFont(FONT), {'wght': w})
        _fonts[w] = (f.getGlyphSet(), f.getBestCmap(), f['head'].unitsPerEm, f['OS/2'].sCapHeight)
    return _fonts[w]


def text(s, x, baseline, size, weight=700, track=0.0):
    """Text als Pfad. track in em. Gibt (d, rechte Kante) zurück."""
    gs, cmap, upm, _ = font(weight)
    k = size / upm
    pen, bp = SVGPathPen(gs), BoundsPen(gs)
    cx = x
    for i, ch in enumerate(s):
        if ch == ' ':
            cx += gs[cmap[32]].width * k + track * size
            continue
        g = cmap[ord(ch)]
        t = (k, 0, 0, -k, cx, baseline)
        gs[g].draw(TransformPen(pen, t))
        gs[g].draw(TransformPen(bp, t))
        cx += gs[g].width * k + (track * size if i < len(s) - 1 else 0)
    return pen.getCommands(), bp.bounds[2]


def cap(size, weight=700):
    _, _, upm, c = font(weight)
    return c / upm * size


# Plektrum (200 x 236), oben dunkel, unten orange, dazwischen eine Welle als Lücke
PICK = 'M100 234 C80 234 8 130 3 74 C-1 28 38 2 100 2 C162 2 201 28 197 74 C192 130 120 234 100 234 Z'
WAVE = 'M-10 150 C28 168 62 168 96 146 C130 124 158 96 212 90'
TOP = WAVE + ' L212 -10 L-10 -10 Z'


def icon(x, y, h, top, uid):
    k = h / 236
    return f'''<g transform="translate({x:.2f} {y:.2f}) scale({k:.5f})">
<clipPath id="c{uid}"><path d="{PICK}"/></clipPath>
<mask id="m{uid}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="276"><rect x="-20" y="-20" width="240" height="276" fill="#fff"/><path d="{WAVE}" stroke="#000" stroke-width="15" fill="none"/></mask>
<g clip-path="url(#c{uid})" mask="url(#m{uid})"><path d="{PICK}" fill="{ORANGE}"/><path d="{TOP}" fill="{top}"/></g>
</g>'''


def svg(w, h, inner, label='FreeStrummer'):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" role="img" aria-label="{label}">'
            f'<title>{label}</title>\n{inner}\n</svg>\n')


def write(rel, content):
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(content)
    print('  ', rel)


def full_logo(ink, top, tag, line, uid):
    """Wie die Vorlage: Plektrum | FreeStrummer + ——— FREE TABS & CHORDS ———"""
    size = 200
    c = cap(size)
    top_y = 40
    base = top_y + c
    ih = c * 2.55
    iy = top_y + c / 2 + 30 - ih / 2
    iw = ih * 200 / 236
    div_x = iw + 70
    tx = div_x + 70
    dF, rF = text('Free', tx, base, size)
    dS, rS = text('Strummer', rF + 2, base, size)
    # Unterzeile mit Linien links und rechts
    tsize = 50
    tbase = base + 46 + cap(tsize, 600)
    probe, pr = text('FREE TABS & CHORDS', 0, tbase, tsize, 600, 0.32)
    tw = pr
    total = rS - tx
    gap = 36
    linew = (total - tw - 2 * gap) / 2
    tagx = tx + linew + gap
    dT, _ = text('FREE TABS & CHORDS', tagx, tbase, tsize, 600, 0.32)
    ly = tbase - cap(tsize, 600) / 2
    lines = (f'<rect x="{tx:.1f}" y="{ly - 2:.1f}" width="{linew:.1f}" height="4" fill="{line}"/>'
             f'<rect x="{rS - linew:.1f}" y="{ly - 2:.1f}" width="{linew:.1f}" height="4" fill="{line}"/>')
    bottom = max(tbase, iy + ih) + 40
    inner = (icon(0, iy, ih, top, uid)
             + f'\n<rect x="{div_x - 2:.1f}" y="{top_y - 10:.1f}" width="4" height="{tbase - top_y + 20:.1f}" fill="{line}"/>'
             + f'\n<path d="{dF}" fill="{ORANGE}"/><path d="{dS}" fill="{ink}"/>'
             + f'\n<path d="{dT}" fill="{tag}"/>{lines}')
    return svg(rS + 4, bottom, inner)


def header_logo(ink, top, uid):
    """Einzeilig für den Header: Plektrum + FreeStrummer, Plektrum mittig zur Großbuchstabenhöhe"""
    size = 100
    c = cap(size)
    ih = c * 1.75
    iw = ih * 200 / 236
    base = (ih - c) / 2 + c
    tx = iw + 24
    dF, rF = text('Free', tx, base, size)
    dS, rS = text('Strummer', rF + 1, base, size)
    inner = icon(0, 0, ih, top, uid) + f'\n<path d="{dF}" fill="{ORANGE}"/><path d="{dS}" fill="{ink}"/>'
    return svg(rS + 2, ih + 1, inner)


if __name__ == '__main__':
    print('Logo:')
    write('public/brand/freestrummer-logo.svg', full_logo(DARK, DARK, GREY, LINE, 'a'))
    write('public/brand/freestrummer-logo-white.svg', full_logo(WHITE, WHITE, '#d0d0d0', '#bdbdbd', 'b'))
    write('public/brand/freestrummer-logo-horizontal.svg', header_logo(DARK, DARK, 'c'))
    write('public/brand/freestrummer-logo-horizontal-white.svg', header_logo(WHITE, WHITE, 'd'))
    write('public/brand/freestrummer-icon.svg', svg(200, 236, icon(0, 0, 236, DARK, 'e')))
    write('public/brand/freestrummer-icon-white.svg', svg(200, 236, icon(0, 0, 236, WHITE, 'f')))
    write('src/assets/freestrummer-logo-horizontal-current.svg', header_logo('currentColor', 'currentColor', 'h'))
    write('src/assets/freestrummer-icon-current.svg', svg(200, 236, icon(0, 0, 236, 'currentColor', 'i')))
    # Favicon: wird in dunklen Browser-Tabs oben weiß
    fav = svg(200, 236, icon(0, 0, 236, DARK, 'z')).replace(
        f'fill="{DARK}"', f'class="top" fill="{DARK}"').replace(
        '<title>', '<style>@media (prefers-color-scheme: dark){.top{fill:#fff}}</style><title>', 1)
    write('public/favicon.svg', fav)
