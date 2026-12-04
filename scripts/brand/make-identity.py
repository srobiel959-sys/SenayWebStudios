"""FRONTDOR – den offisielle logoen som presise vektorer, i alle varianter.

    npm run build                           # henter Jost til .next/static/media
    python3 scripts/brand/make-identity.py  # krever fontTools, uharfbuzz, brotli og shapely

Kilden er Senays merkevareark (desember 2026): symbolet «den geometriske døra» og ordmerket
FRONTDOR med taglinen NETTSIDER FOR BEDRIFTER. Symbolet er målt i arket og bygget opp igjen med
rette kanter: rammen har én felles vinkel (ca. 20°), og alle mellomrom mellom flatene er like
brede. Ordmerket er Manrope Medium (500), Senays valg 02.12.2026 («elegant, moderne og
balansert»); taglinen er Manrope SemiBold (600), så den holder seg lesbar i liten størrelse.
Begge har samme plassering, versalhøyde og bredde som i arket, og taglinen er sperret til
nøyaktig samme bredde som ordmerket. (Arket brukte Jost Bold, målt som best treff av 13 skrifter.)
Manrope ligger i scripts/brand/fonts/ (SIL Open Font License).

Ingenting her er tegnet på nytt: koordinatene er målt i arket (lys versjon, 260 × 250 px utsnitt)
og bare rettet opp der arket har ujevne kanter. Skriver til brand-kit/identitet/.
"""

import importlib.util
import math
import pathlib

from shapely.geometry import Polygon, box
from shapely.ops import unary_union

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "brand-kit" / "identitet"

NAVY = "#071831"
WHITE = "#FFFFFF"
SILVER = "#A6A9B0"

# Gjenbruk skrift-verktøyene fra make-logo.py (Face, text_path, fmt).
_spec = importlib.util.spec_from_file_location("make_logo", pathlib.Path(__file__).with_name("make-logo.py"))
_ml = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_ml)
Face, text_path, fmt = _ml.Face, _ml.text_path, _ml.fmt

MANROPE = pathlib.Path(__file__).with_name("fonts") / "manrope-latin-wght-normal.woff2"


def manrope(weight):
    """Manrope (variabel) låst til en vekt, med samme verktøy som Jost i make-logo.py."""
    from fontTools.ttLib import TTFont

    original = _ml.find_font
    _ml.find_font = lambda family, need_char: TTFont(MANROPE)
    try:
        return Face("Manrope", {"wght": weight}, "F")
    finally:
        _ml.find_font = original

# ---------------------------------------------------------------------------- symbolet
# Enheter: piksler i arkets utsnitt. Rammens skrå kanter: stigning -0.355 (ca. 19,5°).
M = -0.355
GAP = 7.0  # mellomrommet mellom navy og sølv, som i arket


def _frame():
    """Den navy rammen med døra på gløtt (ett stykke), og håndtaket som et hull."""
    left, right, hinge, inner, free = 28.0, 196.0, 75.0, 149.0, 113.0
    top_left = 97.0
    y = lambda x0, y0, x: y0 + M * (x - x0)  # linje med rammens vinkel
    pts = [
        (left, top_left),                      # øverst til venstre
        (right, y(left, top_left, right)),     # øverst til høyre
        (right, 164.0),                        # høyre stolpe, nederst
        (inner, y(right, 164.0, inner)),       # høyre stolpe, innerst nede
        (inner, y(hinge, 122.0, inner)),       # åpningen, øverst til høyre
        (hinge, 122.0),                        # hengselen, øverst
        (free, 145.0),                         # døra, frie kant øverst
        (free, 227.0),                         # døra, frie kant nederst
        (hinge, 198.0),                        # hengselen, nederst
        (left, y(hinge, 198.0, left)),         # venstre stolpe, nederst
    ]
    return Polygon(pts)


def _handle():
    """Håndtaket: en avrundet spalte i døra (ca. 4,6 × 18 i arket)."""
    cx, cy, w, h = 99.5, 176.0, 4.6, 18.0
    return box(cx - w / 2, cy - h / 2 + w / 2, cx + w / 2, cy + h / 2 - w / 2).buffer(w / 2, quad_segs=16)


def _planes(frame, gap):
    """De to sølvflatene bak rammen, kuttet av rammen pluss mellomrommet."""
    cut = frame.buffer(gap, join_style="mitre", mitre_limit=10)
    # Flaten øverst til venstre: venstre kant i hengselens linje, øvre kant stiger 0.424, nedre kant
    # er rammens overkant. Den ligger bare over rammen (synes ikke gjennom døråpningen).
    top = lambda x: 22.0 + 0.424 * (x - 76.0)
    frame_top = lambda x: 97.0 + M * (x - 28.0)
    apex_x = (97.0 - M * 28.0 - 22.0 + 0.424 * 76.0) / (0.424 - M)
    g1 = Polygon([(76.0, top(76.0)), (apex_x, top(apex_x)), (76.0, frame_top(76.0))])
    # Flaten til høyre: øvre kant stiger 0.33, nedre kant 0.4875, høyre kant loddrett.
    g2 = Polygon([(150.0, 70.0 - 0.33 * 54.0), (236.0, 70.0 + 0.33 * 32.0), (236.0, 227.5), (150.0, 227.5 - 0.4875 * 86.0)])
    return [g.difference(cut) for g in (g1, g2)]


def symbol_geometry(gap=GAP):
    frame = _frame()
    door = frame.difference(_handle())
    planes = [p for p in _planes(frame, gap) if not p.is_empty]
    every = unary_union([door, *planes])
    minx, miny, maxx, maxy = every.bounds
    return door, planes, (minx, miny, maxx, maxy)


def _path(geom, dx, dy, s):
    """Shapely-polygon(er) → SVG-sti (med hull), flyttet og skalert."""
    polys = getattr(geom, "geoms", [geom])
    parts = []
    for p in polys:
        for ring in [p.exterior, *p.interiors]:
            c = list(ring.coords)[:-1]
            parts.append("M" + "L".join(f"{fmt((x - dx) * s)} {fmt((y - dy) * s)}" for x, y in c) + "Z")
    return "".join(parts)


def symbol_svg(frame_color, plane_color, height, x=0.0, y=0.0, gap=GAP):
    """Symbolet som SVG-grupper, med høyden `height`, øverste venstre hjørne i (x, y)."""
    door, planes, (minx, miny, maxx, maxy) = symbol_geometry(gap)
    s = height / (maxy - miny)
    g = f'<g transform="translate({fmt(x)} {fmt(y)})">'
    g += f'<path fill="{plane_color}" d="{_path(unary_union(planes), minx, miny, s)}"/>'
    g += f'<path fill="{frame_color}" fill-rule="evenodd" d="{_path(door, minx, miny, s)}"/>'
    return g + "</g>", (maxx - minx) * s


# ---------------------------------------------------------------------------- ordmerket

# Målt i arket (lys versjon), i forhold til symbolets høyde (206 px):
SYMBOL_H = 206.0
WORD_GAP = 61.0 / SYMBOL_H      # fra symbolet til ordmerket
WORD_TOP = 71.0 / SYMBOL_H      # fra symbolets topp til versalenes topp
WORD_CAP = 52.0 / SYMBOL_H      # versalhøyden i ordmerket
WORD_WIDTH = 493.0 / 52.0       # ordmerkets bredde i versalhøyder
TAG_TOP = 145.0 / SYMBOL_H      # fra symbolets topp til taglinens topp
TAG_CAP = 17.5 / SYMBOL_H       # taglinens versalhøyde

NAME = "FRONTDOR"
TAGLINE = "NETTSIDER FOR BEDRIFTER"


def ink_line(face, text, size, spacing_em):
    """Tekst som sti med blekket fra x=0 (ikke fra første tegns sidelager). Grunnlinje y=0.
    Returnerer (d, blekkbredde)."""
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen

    s = size / face.upem
    glyphs, _ = face.shape(text, letter_spacing=spacing_em * face.upem)
    inked = [(name, x, face.bounds(name)) for name, x in glyphs if face.bounds(name) is not None]
    xmin = min(x + b[0] for _, x, b in inked)
    xmax = max(x + b[2] for _, x, b in inked)
    pen = SVGPathPen(face.gs, ntos=fmt)
    for name, x, _ in inked:
        face.gs[name].draw(TransformPen(pen, (s, 0, 0, -s, (x - xmin) * s, 0)))
    return pen.getCommands(), (xmax - xmin) * s


def tracked_line(face, text, cap_px, target_width):
    """Tekst som sti, sperret så blekket blir akkurat target_width bredt. Grunnlinje y=0."""
    size = cap_px * face.upem / face.os2.sCapHeight
    _, w0 = ink_line(face, text, size, 0.0)
    gaps = len(text) - 1
    spacing_em = (target_width - w0) / gaps / size if gaps else 0.0
    d, w = ink_line(face, text, size, spacing_em)
    return d, w, spacing_em


# Taglinen per språk (samme tekst som brand.tagline i src/content/brand.ts, i versaler).
# Bare den norske er bekreftet av Senay; de andre er oversettelser (TODO).
TAGLINES = {
    "no": "NETTSIDER FOR BEDRIFTER",
    "en": "WEBSITES FOR BUSINESSES",
    "sv": "HEMSIDOR FÖR FÖRETAG",
    "da": "HJEMMESIDER TIL VIRKSOMHEDER",
    "fi": "KOTISIVUT YRITYKSILLE",
}


def lockup_parts(frame, plane, word, tag, height=206.0, pad=0.0, tagline=TAGLINE):
    """Liggende logo: symbol + FRONTDOR + tagline, med målene fra arket. Returnerer (body, bredde, høyde)."""
    word_face, tag_face = manrope(500), manrope(600)
    sym, sym_w = symbol_svg(frame, plane, height, pad, pad)
    cap = WORD_CAP * height
    width = WORD_WIDTH * cap
    wd, _, _ = tracked_line(word_face, NAME, cap, width)
    td, _, _ = tracked_line(tag_face, tagline, TAG_CAP * height, width)
    x = pad + sym_w + WORD_GAP * height
    body = sym
    body += f'<path fill="{word}" transform="translate({fmt(x)} {fmt(pad + (WORD_TOP + WORD_CAP) * height)})" d="{wd}"/>'
    body += f'<path fill="{tag}" transform="translate({fmt(x)} {fmt(pad + (TAG_TOP + TAG_CAP) * height)})" d="{td}"/>'
    return body, x + width + pad, height + 2 * pad


def lockup_svg(frame, plane, word, tag, height=206.0, background=None, pad=0.0, tagline=TAGLINE):
    body, w, h = lockup_parts(frame, plane, word, tag, height, pad, tagline)
    bg = f'<rect width="{fmt(w)}" height="{fmt(h)}" fill="{background}"/>' if background else ""
    return svg(w, h, bg + body, f"{NAME} – {tagline.capitalize()}")


def compact_parts(frame, plane, word, height=206.0, pad=0.0):
    """Kompakt logo til små størrelser (menyen): symbol + FRONTDOR uten tagline, ordmerket midt på
    symbolet. Samme symbol, skrift, versalhøyde og avstand som den fulle logoen."""
    sym, sym_w = symbol_svg(frame, plane, height, pad, pad)
    cap = WORD_CAP * height
    width = WORD_WIDTH * cap
    wd, _, _ = tracked_line(manrope(500), NAME, cap, width)
    x = pad + sym_w + WORD_GAP * height
    baseline = pad + height / 2 + cap / 2
    body = sym + f'<path fill="{word}" transform="translate({fmt(x)} {fmt(baseline)})" d="{wd}"/>'
    return body, x + width + pad, height + 2 * pad


def compact_svg(frame, plane, word):
    body, w, h = compact_parts(frame, plane, word)
    return svg(w, h, body, NAME)


def icon_svg(frame, plane, size=96.0, background=None, pad_ratio=0.0, gap=GAP, radius=0.0):
    """Bare symbolet, sentrert i en kvadratisk flate."""
    inner = size * (1 - 2 * pad_ratio)
    _, _, (minx, miny, maxx, maxy) = symbol_geometry(gap)
    ratio = (maxx - minx) / (maxy - miny)
    h = inner if ratio <= 1 else inner / ratio
    w = h * ratio
    sym, _ = symbol_svg(frame, plane, h, (size - w) / 2, (size - h) / 2, gap)
    body = f'<rect width="{fmt(size)}" height="{fmt(size)}" rx="{fmt(radius)}" fill="{background}"/>' if background else ""
    return svg(size, size, body + sym, NAME)


def svg(w, h, body, title):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fmt(w)} {fmt(h)}" width="{fmt(w)}" height="{fmt(h)}" '
        f'role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
    )


# ---------------------------------------------------------------------------- alle variantene

def canvas(w, h, body, title):
    return svg(w, h, f'<rect width="{w}" height="{h}" fill="{NAVY}"/>' + body, title)


def placed(parts, x, y, width):
    """Setter (body, w, h) inn med gitt bredde, øverste venstre hjørne i (x, y). Returnerer (svg, høyde)."""
    body, w, h = parts
    s = width / w
    return f'<g transform="translate({fmt(x)} {fmt(y)}) scale({fmt(s)})">{body}</g>', h * s


SLOGAN = {"no": "Kundene dømmer deg ved døra."}  # bare norsk er bestemt (se brand.ts)


def slogan_path(text, size, cx, baseline):
    d, w = ink_line(manrope(500), text, size, 0.0)
    return f'<path fill="{SILVER}" transform="translate({fmt(cx - w / 2)} {fmt(baseline)})" d="{d}"/>'


def compositions():
    """Delingsbilder (1200×630) per språk og bilder til sosiale medier, på navy."""
    og, social = OUT / "og", OUT / "sosiale"
    og.mkdir(parents=True, exist_ok=True)
    social.mkdir(parents=True, exist_ok=True)
    out = {}
    for lang, tagline in TAGLINES.items():
        lock = lockup_parts(WHITE, SILVER, WHITE, SILVER, tagline=tagline)
        width = 760
        h = lock[2] * width / lock[1]
        slogan = SLOGAN.get(lang)
        total = h + (70 if slogan else 0)
        top = (630 - total) / 2
        body, _ = placed(lock, (1200 - width) / 2, top, width)
        if slogan:
            body += slogan_path(slogan, 34, 600, top + h + 62)
        out[og / f"frontdor-og-{lang}.svg"] = canvas(1200, 630, body, f"{NAME} – {tagline.capitalize()}")
    no = lockup_parts(WHITE, SILVER, WHITE, SILVER)
    # Profilbilde: symbolet godt innenfor sirkelen.
    out[social / "frontdor-profilbilde-1080.svg"] = canvas(1080, 1080, icon_svg(WHITE, SILVER, size=1080, pad_ratio=0.24).split(">", 1)[1].rsplit("</svg>", 1)[0].split("</title>", 1)[1], NAME)
    # Instagram 1080×1350: logoen og slagordet midt på.
    body, h = placed(no, 140, 0, 800)
    top = (1350 - (h + 90)) / 2
    body, h = placed(no, 140, top, 800)
    out[social / "frontdor-instagram-1080x1350.svg"] = canvas(1080, 1350, body + slogan_path(SLOGAN["no"], 46, 540, top + h + 80), NAME)
    # LinkedIn 1584×396: profilbildet dekker nede til venstre, så logoen står til høyre for midten.
    body, h = placed(no, 0, 0, 620)
    body, h = placed(no, 900 - 310, (396 - h) / 2, 620)
    out[social / "frontdor-linkedin-1584x396.svg"] = canvas(1584, 396, body, NAME)
    # Facebook 1640×624: alt innenfor midten.
    body, h = placed(no, 0, 0, 700)
    body, h = placed(no, 820 - 350, (624 - h) / 2, 700)
    out[social / "frontdor-facebook-1640x624.svg"] = canvas(1640, 624, body, NAME)
    for path, content in out.items():
        path.write_text(content)
    print(f"{len(out)} delings- og sosiale bilder i {OUT.relative_to(ROOT)}/og og /sosiale")


def web_files():
    """Filene nettsiden bruker (public/brand/) og målene til <Logo> (logo-sizes.generated.ts)."""
    import json, re

    pub = ROOT / "public" / "brand"
    files = {
        "frontdor-kompakt-navy.svg": compact_svg(NAVY, SILVER, NAVY),
        "frontdor-kompakt-hvit.svg": compact_svg(WHITE, SILVER, WHITE),
        "frontdor-symbol-navy.svg": icon_svg(NAVY, SILVER),
        "frontdor-symbol-hvit.svg": icon_svg(WHITE, SILVER),
        "frontdor-favicon.svg": icon_svg(WHITE, SILVER, background=NAVY, pad_ratio=0.16, gap=12, radius=20),
        "frontdor-app-ikon.svg": icon_svg(WHITE, SILVER, background=NAVY, pad_ratio=0.2, gap=10),
        "frontdor-maskerbar.svg": icon_svg(WHITE, SILVER, background=NAVY, pad_ratio=0.28, gap=10),
    }
    for lang, tagline in TAGLINES.items():
        files[f"frontdor-logo-navy-{lang}.svg"] = lockup_svg(NAVY, SILVER, NAVY, SILVER, tagline=tagline)
        files[f"frontdor-logo-hvit-{lang}.svg"] = lockup_svg(WHITE, SILVER, WHITE, SILVER, tagline=tagline)
    for name, content in files.items():
        (pub / name).write_text(content)

    def size(name):
        vb = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', files[name])
        return [float(vb.group(1)), float(vb.group(2))]

    sizes = {
        "compact": size("frontdor-kompakt-navy.svg"),
        "symbol": size("frontdor-symbol-navy.svg"),
        "full": {lang: size(f"frontdor-logo-navy-{lang}.svg") for lang in TAGLINES},
    }
    (ROOT / "src" / "components" / "logo-sizes.generated.ts").write_text(
        "// Laget av scripts/brand/make-identity.py. Ikke rediger for hånd.\n"
        "// Målene (viewBox) til logofilene i public/brand/, så <Logo> aldri strekkes.\n\n"
        f"export const logoSizes = {json.dumps(sizes)} as const;\n"
    )
    print(f"{len(files)} filer til nettsiden i public/brand/, mål i src/components/logo-sizes.generated.ts")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    files = {
        # 1. Mørk versjon: navy bunn, hvit logo, sølv detaljer (med og uten bunn).
        "frontdor-logo-mork.svg": lockup_svg(WHITE, SILVER, WHITE, SILVER, background=NAVY, pad=60),
        "frontdor-logo-hvit-solv.svg": lockup_svg(WHITE, SILVER, WHITE, SILVER),
        # 2. Lys versjon: hvit bunn, navy logo, sølv detaljer.
        "frontdor-logo-lys.svg": lockup_svg(NAVY, SILVER, NAVY, SILVER, background=WHITE, pad=60),
        "frontdor-logo-navy-solv.svg": lockup_svg(NAVY, SILVER, NAVY, SILVER),
        # 3. Bare symbolet.
        "frontdor-symbol-navy-solv.svg": icon_svg(NAVY, SILVER),
        "frontdor-symbol-hvit-solv.svg": icon_svg(WHITE, SILVER),
        # 4. Monokrom hvit og 5. monokrom navy (mellomrommene er hull, så de virker på alle bunner).
        "frontdor-logo-mono-hvit.svg": lockup_svg(WHITE, WHITE, WHITE, WHITE),
        "frontdor-logo-mono-navy.svg": lockup_svg(NAVY, NAVY, NAVY, NAVY),
        "frontdor-symbol-mono-hvit.svg": icon_svg(WHITE, WHITE),
        "frontdor-symbol-mono-navy.svg": icon_svg(NAVY, NAVY),
        # Kompakt (uten tagline) til små størrelser, som menyen.
        "frontdor-kompakt-navy.svg": compact_svg(NAVY, SILVER, NAVY),
        "frontdor-kompakt-hvit.svg": compact_svg(WHITE, SILVER, WHITE),
        # Små størrelser (favicon, app-ikon): samme symbol, bredere mellomrom så flatene ikke flyter sammen.
        "frontdor-favicon.svg": icon_svg(WHITE, SILVER, background=NAVY, pad_ratio=0.16, gap=12, radius=20),
        "frontdor-app-ikon.svg": icon_svg(WHITE, SILVER, background=NAVY, pad_ratio=0.2, gap=10),
    }
    for name, content in files.items():
        (OUT / name).write_text(content)
    print(f"{len(files)} filer skrevet til {OUT.relative_to(ROOT)}")
    web_files()
    compositions()
    for lang, tagline in TAGLINES.items():
        _, _, tsw = tracked_line(manrope(600), tagline, TAG_CAP / WORD_CAP * 100, WORD_WIDTH * 100)
        print(f"  tagline {lang}: sperring {tsw:.3f} em")


if __name__ == "__main__":
    main()
