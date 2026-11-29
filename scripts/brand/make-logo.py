"""Lager Frontdør-logoen som rene SVG-er (tekst konvertert til paths, ingen font trengs).

    npm run build                      # henter Bodoni Moda og Jost til .next/static/media
    python3 scripts/brand/make-logo.py # krever fontTools, uharfbuzz og brotli (pip install fonttools uharfbuzz brotli)

Skriver til public/brand/ og brand-kit/logo/. Se brand-kit/README.md for bruk.

Ikonet «Døra på gløtt» er tegnet for hånd i et 96×96-rutenett. Ordmerket er Bodoni Moda
(opsz 16, vekt 400) med kerning; i ordmerket byttes «ø» med en liten dør tegnet med samme
tykke stammer og tynne hårstrek som bokstaven «o» i samme font.
"""

import io
import math
import pathlib
import sys

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parents[2]
MEDIA = ROOT / ".next" / "static" / "media"
OUT_PUBLIC = ROOT / "public" / "brand"
OUT_KIT = ROOT / "brand-kit" / "logo"

NAVY = "#071630"
CREAM = "#FAF8F5"
NAME = "Frontdør"
TAGLINES = {"no": "NETTSIDER FOR BEDRIFTER", "en": "WEBSITES FOR BUSINESSES"}  # en: TODO, ikke bekreftet

FONT_SIZE = 100  # px; ordmerket tegnes i denne størrelsen før lockupene skaleres


def fmt(v):
    return ("%.2f" % v).rstrip("0").rstrip(".")


# ------------------------------------------------------------------ fonter


def find_font(family, need_char):
    for f in sorted(MEDIA.glob("*.woff2")):
        font = TTFont(f)
        if font["name"].getDebugName(1) == family and ord(need_char) in font.getBestCmap():
            return font
    sys.exit(f"Fant ikke {family} med «{need_char}» i {MEDIA}. Kjør npm run build først.")


class Face:
    """En variabel font, låst til én posisjon (f.eks. opsz 16, vekt 400)."""

    def __init__(self, family, location, need_char):
        self.font = find_font(family, need_char)
        self.loc = location
        self.gs = self.font.getGlyphSet(location=location)
        self.order = self.font.getGlyphOrder()
        self.cmap = self.font.getBestCmap()
        self.upem = self.font["head"].unitsPerEm
        self.os2 = self.font["OS/2"]
        # HarfBuzz leser ikke woff2: pakk ut til TTF i minnet.
        self.font.flavor = None
        buf = io.BytesIO()
        self.font.save(buf)
        self.hb = hb.Font(hb.Face(buf.getvalue()))
        self.hb.set_variations(location)

    def bounds(self, name):
        bp = BoundsPen(self.gs)
        self.gs[name].draw(bp)
        return bp.bounds

    def shape(self, text, letter_spacing=0.0):
        """[(glyfnavn, x)] i font-enheter, med kerning."""
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hb, buf, {"kern": True, "liga": False})
        x, out = 0.0, []
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            out.append((self.order[info.codepoint], x + pos.x_offset))
            x += pos.x_advance + letter_spacing
        return out, x - letter_spacing


# ------------------------------------------------------------------ døra i «ø»


def door_glyph(pen, x0, face):
    """Døra som erstatter «ø»: to tykke stammer med buet topp (hårstrek øverst, som i «o»),
    rett bunn, et håndtak og en terskel. Tegnes i font-enheter med glyfens origo i x0."""
    o = face.bounds(face.cmap[ord("o")])  # (xMin, yMin, xMax, yMax)
    o_left, o_top = o[0], o[3]
    o_width = o[2] - o[0]
    stem = 196          # tykk stamme, som sidene i «o» (208) og stammen i «n»
    hair = 30           # hårstrek, som toppen av «o» (26–27)
    width = o_width * 0.80
    L = x0 + o_left + (o_width - width) / 2
    R = L + width
    top = o_top
    rx = width / 2
    ry = rx * 0.92
    yA = top - ry               # der buen begynner
    mid = (L + R) / 2
    k = 0.5523                  # kubisk tilnærming til en kvart ellipse

    def quarter(cx, cy, rx_, ry_, start, end):
        # kvart ellipse fra vinkel start til end (grader, 0 = høyre, 90 = topp)
        a0, a1 = math.radians(start), math.radians(end)
        p0 = (cx + rx_ * math.cos(a0), cy + ry_ * math.sin(a0))
        p3 = (cx + rx_ * math.cos(a1), cy + ry_ * math.sin(a1))
        d = 1 if end > start else -1
        c1 = (p0[0] - d * k * rx_ * math.sin(a0), p0[1] + d * k * ry_ * math.cos(a0))
        c2 = (p3[0] + d * k * rx_ * math.sin(a1), p3[1] - d * k * ry_ * math.cos(a1))
        return c1, c2, p3

    irx = rx - stem
    iry = ry - hair
    # Selve døra (∩): én kontur
    pen.moveTo((L, 0))
    pen.lineTo((L, yA))
    pen.curveTo(*quarter(mid, yA, rx, ry, 180, 90))
    pen.curveTo(*quarter(mid, yA, rx, ry, 90, 0))
    pen.lineTo((R, 0))
    pen.lineTo((R - stem, 0))
    pen.lineTo((R - stem, yA))
    pen.curveTo(*quarter(mid, yA, irx, iry, 0, 90))
    pen.curveTo(*quarter(mid, yA, irx, iry, 90, 180))
    pen.lineTo((L + stem, 0))
    pen.closePath()
    # Håndtaket: en prikk inne i døra, nær høyre stamme
    r = 44
    cx, cy = R - stem - r - 46, face.os2.sxHeight * 0.46
    pen.moveTo((cx + r, cy))
    pen.curveTo((cx + r, cy + k * r), (cx + k * r, cy + r), (cx, cy + r))
    pen.curveTo((cx - k * r, cy + r), (cx - r, cy + k * r), (cx - r, cy))
    pen.curveTo((cx - r, cy - k * r), (cx - k * r, cy - r), (cx, cy - r))
    pen.curveTo((cx + k * r, cy - r), (cx + r, cy - k * r), (cx + r, cy))
    pen.closePath()
    # Skråstreken fra den ekte «ø» i Bodoni (egen kontur i fonten), så bokstaven fortsatt leses som ø.
    slash = [(112, -246), (976, 1158), (1003, 1158), (139, -246)]
    pen.moveTo((x0 + slash[0][0], slash[0][1]))
    for px, py in slash[1:]:
        pen.lineTo((x0 + px, py))
    pen.closePath()
    # Terskelen: hårstrek under døra, litt bredere enn den
    ext = width * 0.16
    pen.moveTo((L - ext, -hair))
    pen.lineTo((R + ext, -hair))
    pen.lineTo((R + ext, 0))
    pen.lineTo((L - ext, 0))
    pen.closePath()


def wordmark_path(face, door):
    """Ordmerket som én SVG-sti med grunnlinjen på y=0 (y nedover). Returnerer (d, bredde, ink-bounds)."""
    s = FONT_SIZE / face.upem
    glyphs, _ = face.shape(NAME)
    pen = SVGPathPen(face.gs, ntos=fmt)
    tp = TransformPen(pen, (s, 0, 0, -s, 0, 0))
    xmin, xmax, ymin, ymax = math.inf, -math.inf, math.inf, -math.inf
    for name, x in glyphs:
        if door and name == face.cmap[ord("ø")]:
            door_glyph(tp, x, face)
            o = face.bounds(face.cmap[ord("o")])
            ow = (o[2] - o[0]) * 0.80
            b = (x + o[0] + (o[2] - o[0] - ow) / 2 - ow * 0.16, -246, x + o[0] + (o[2] - o[0] + ow) / 2 + ow * 0.16, 1158)
        else:
            self_b = face.bounds(name)
            if self_b is None:
                continue
            face.gs[name].draw(TransformPen(pen, (s, 0, 0, -s, x * s, 0)))
            b = (x + self_b[0], self_b[1], x + self_b[2], self_b[3])
        xmin, xmax = min(xmin, b[0] * s), max(xmax, b[2] * s)
        ymin, ymax = min(ymin, -b[3] * s), max(ymax, -b[1] * s)
    return pen.getCommands(), (xmin, ymin, xmax, ymax)


def text_path(face, text, size, spacing_em):
    """Linje med tekst (f.eks. taglinen) som SVG-sti, grunnlinje y=0, venstre kant x=0."""
    s = size / face.upem
    glyphs, width = face.shape(text, letter_spacing=spacing_em * face.upem)
    pen = SVGPathPen(face.gs, ntos=fmt)
    for name, x in glyphs:
        if face.bounds(name) is None:
            continue
        face.gs[name].draw(TransformPen(pen, (s, 0, 0, -s, x * s, 0)))
    return pen.getCommands(), width * s


# ------------------------------------------------------------------ ikonet


def icon_shapes(ink, accent, favicon=False):
    """«Døra på gløtt» i et 96×96-rutenett. ink = karm, dørblad og terskel; accent = håndtaket."""
    if favicon:
        # Forenklet til små størrelser: tykkere karm, ingen terskel, større glipe.
        return (
            f'<path d="M27 84V16H69V84" fill="none" stroke="{ink}" stroke-width="8" stroke-linejoin="miter"/>'
            f'<path d="M31 20 54 26V75L31 80Z" fill="{ink}"/>'
            f'<circle cx="48.5" cy="51" r="3.4" fill="{accent}"/>'
        )
    return (
        f'<path d="M22 90V8H74V90" fill="none" stroke="{ink}" stroke-width="4" stroke-linejoin="miter"/>'
        f'<path d="M24 10 58 17V83L24 90Z" fill="{ink}"/>'
        f'<circle cx="52" cy="50.5" r="2.6" fill="{accent}"/>'
        f'<path d="M12 90H84" fill="none" stroke="{ink}" stroke-width="3"/>'
    )


def horizontal_lockup(files, mark, cap, ink, accent, name):
    d, x0, y0, x1, y1 = mark
    icon_scale = cap * 1.22 / 84
    icon_px = 96 * icon_scale
    icon_top = -90 * icon_scale  # terskelen (y=90 i ikonet) på grunnlinjen (y=0)
    gap = icon_px * 0.22
    word_x = icon_px + gap - x0
    top = min(icon_top + 6 * icon_scale, y0) - 4
    bottom = max(4 * icon_scale, y1) + 4
    width = word_x + x1 + 4
    body = (
        f'<g transform="translate(0 {fmt(icon_top)}) scale({fmt(icon_scale)})">{icon_shapes(ink, accent)}</g>'
        f'<path fill="{ink}" transform="translate({fmt(word_x)} 0)" d="{d}"/>'
    )
    files[name] = svg(width, bottom - top, f'<g transform="translate(0 {fmt(-top)})">{body}</g>', NAME)


def svg(viewbox_w, viewbox_h, body, title, width=None, height=None):
    w = fmt(width if width is not None else viewbox_w)
    h = fmt(height if height is not None else viewbox_h)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fmt(viewbox_w)} {fmt(viewbox_h)}" '
        f'width="{w}" height="{h}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
    )


# ------------------------------------------------------------------ alt sammen


def main():
    bodoni = Face("Bodoni Moda", {"opsz": 16, "wght": 400}, "ø")
    jost = Face("Jost", {"wght": 500}, "Ø")

    marks = {}
    for key, door in (("wordmark", True), ("wordmark-plain", False)):
        d, (x0, y0, x1, y1) = wordmark_path(bodoni, door)
        marks[key] = (d, x0, y0, x1, y1)

    cap = bodoni.os2.sCapHeight * FONT_SIZE / bodoni.upem  # 75 px
    files = {}
    tones = {"": (NAVY, CREAM), "-light": (NAVY, CREAM), "-dark": (CREAM, NAVY)}

    for suffix, (ink, accent) in tones.items():
        # Ikonet
        files[f"frontdor-icon{suffix}.svg"] = svg(96, 96, icon_shapes(ink, accent), NAME)
        # Ordmerkene (med litt luft rundt blekket)
        pad = 4
        for key in ("wordmark", "wordmark-plain"):
            d, x0, y0, x1, y1 = marks[key]
            w, h = x1 - x0 + 2 * pad, y1 - y0 + 2 * pad
            body = f'<path fill="{ink}" transform="translate({fmt(pad - x0)} {fmt(pad - y0)})" d="{d}"/>'
            files[f"frontdor-{key}{suffix}.svg"] = svg(w, h, body, NAME)

        # Liggende: ikon + ordmerke. Karmen (84 av 96 enheter) er litt høyere enn versalene,
        # og terskelen står på grunnlinjen. «-plain» har vanlig «ø» (små størrelser, f.eks. menyen).
        for variant, mark in (("", "wordmark"), ("-plain", "wordmark-plain")):
            horizontal_lockup(files, marks[mark], cap, ink, accent, f"frontdor-lockup-horizontal{variant}{suffix}.svg")
        d, x0, y0, x1, y1 = marks["wordmark"]
        # Stående: ikon over ordmerke, taglinen under (Jost 500, versaler, 0.2em).
        for lang, tagline in TAGLINES.items():
            tsize = cap * 0.26
            td, tw = text_path(jost, tagline, tsize, 0.2)
            word_w = x1 - x0
            icon_scale_s = cap * 1.6 / 84
            icon_px_s = 96 * icon_scale_s
            total_w = max(word_w, tw, icon_px_s) + 16
            cx = total_w / 2
            y_icon = 8
            # Fra topp til bunn: ikonet, luft, ordmerket (grunnlinje y_base), luft, taglinen (grunnlinje y_tag).
            y_base = y_icon + 96 * icon_scale_s + cap * 0.40 + cap
            y_tag = y_base + cap * 0.55 + tsize * 0.72
            height = y_tag + 10
            body = (
                f'<g transform="translate({fmt(cx - icon_px_s / 2)} {fmt(y_icon)}) scale({fmt(icon_scale_s)})">{icon_shapes(ink, accent)}</g>'
                f'<path fill="{ink}" transform="translate({fmt(cx - word_w / 2 - x0)} {fmt(y_base)})" d="{d}"/>'
                f'<path fill="{ink}" transform="translate({fmt(cx - tw / 2)} {fmt(y_tag)})" d="{td}"/>'
            )
            name = f"frontdor-lockup-stacked{'' if lang == 'no' else '-en'}{suffix}.svg"
            files[name] = svg(total_w, height, body, f"{NAME} – {tagline.capitalize()}")

    # Favicon-versjonen: krem dør på mørkeblå, avrundet firkant.
    files["frontdor-icon-favicon.svg"] = svg(
        96, 96, f'<rect width="96" height="96" rx="20" fill="{NAVY}"/>' + icon_shapes(CREAM, NAVY, favicon=True), NAME
    )

    # App-ikonet: krem dør (full versjon) på mørkeblå, helt ut i kantene (systemet runder av selv).
    files["frontdor-app-icon.svg"] = svg(
        96, 96,
        f'<rect width="96" height="96" fill="{NAVY}"/>'
        f'<g transform="translate(16.5 16.5) scale(0.656)">{icon_shapes(CREAM, NAVY)}</g>',
        NAME,
    )
    # Maskerbart ikon: ikonet innenfor den trygge sirkelen (80 %), mer luft rundt.
    files["frontdor-maskable-icon.svg"] = svg(
        96, 96,
        f'<rect width="96" height="96" fill="{NAVY}"/>'
        f'<g transform="translate(24 24) scale(0.5)">{icon_shapes(CREAM, NAVY)}</g>',
        NAME,
    )

    for out in (OUT_PUBLIC, OUT_KIT):
        out.mkdir(parents=True, exist_ok=True)
        for name, content in files.items():
            (out / name).write_text(content)
    print(f"{len(files)} filer skrevet til {OUT_PUBLIC.relative_to(ROOT)} og {OUT_KIT.relative_to(ROOT)}")
    for name in sorted(files):
        print("  ", name)

    compositions(files, jost)


# ------------------------------------------------------------------ delingsbilder og sosiale medier

SLOGANS = {
    "no": "Kundene dømmer deg ved døra.",
    # TODO: engelsk slagord er ikke bestemt. Engelske delingsbilder bruker taglinen til da.
    "en": "Websites for businesses",
}
OUT_SOCIAL = ROOT / "brand-kit" / "social"
OUT_OG = ROOT / "brand-kit" / "og"


def nest(svg_text, x, y, width):
    """Setter en ferdig SVG inn i en annen, plassert på (x, y) med gitt bredde."""
    import re

    vb = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', svg_text)
    vw, vh = float(vb.group(1)), float(vb.group(2))
    height = width * vh / vw
    inner = re.sub(r"^<svg[^>]*>", "", svg_text.strip()).removesuffix("</svg>")
    inner = re.sub(r"<title>.*?</title>", "", inner)
    return (
        f'<svg x="{fmt(x)}" y="{fmt(y)}" width="{fmt(width)}" height="{fmt(height)}" viewBox="0 0 {fmt(vw)} {fmt(vh)}">{inner}</svg>',
        height,
    )


def canvas(w, h, body, title):
    return svg(w, h, f'<rect width="{w}" height="{h}" fill="{NAVY}"/>' + body, title)


def compositions(files, jost):
    jost400 = Face("Jost", {"wght": 400}, "ø")
    OUT_SOCIAL.mkdir(parents=True, exist_ok=True)
    OUT_OG.mkdir(parents=True, exist_ok=True)
    out = {}

    def slogan(lang, size, cx, baseline):
        d, w = text_path(jost400, SLOGANS[lang], size, 0.01)
        return f'<path fill="{CREAM}" fill-opacity="0.82" transform="translate({fmt(cx - w / 2)} {fmt(baseline)})" d="{d}"/>'

    horizontal = files["frontdor-lockup-horizontal-dark.svg"]
    stacked = files["frontdor-lockup-stacked-dark.svg"]
    icon = files["frontdor-icon-dark.svg"]

    # Delingsbildet (Open Graph / Twitter), 1200×630: ikon + ordmerke i krem, slagordet under.
    for lang in ("no", "en"):
        lock, lh = nest(horizontal, (1200 - 700) / 2, 0, 700)
        top = (630 - (lh + 40 + 44)) / 2
        lock, lh = nest(horizontal, 250, top, 700)
        out[OUT_OG / f"frontdor-og-{lang}.svg"] = canvas(1200, 630, lock + slogan(lang, 44, 600, top + lh + 40 + 34), NAME)

    # Profilbilde 1080×1080: bare ikonet, godt innenfor en sirkel.
    ic, ih = nest(icon, 1080 * 0.24, 1080 * 0.2, 1080 * 0.52)
    out[OUT_SOCIAL / "frontdor-profilbilde-1080.svg"] = canvas(1080, 1080, ic, NAME)

    # Instagram-innlegg 1080×1350: stående logo og slagordet.
    st, sh = nest(stacked, 140, 0, 800)
    top = (1350 - (sh + 90 + 52)) / 2
    st, sh = nest(stacked, 140, top, 800)
    out[OUT_SOCIAL / "frontdor-instagram-1080x1350.svg"] = canvas(1080, 1350, st + slogan("no", 52, 540, top + sh + 90 + 40), NAME)

    # LinkedIn-banner 1584×396: profilbildet dekker nede til venstre, så innholdet står til høyre for midten.
    lock, lh = nest(horizontal, 0, 0, 560)
    top = (396 - (lh + 28 + 34)) / 2
    lock, lh = nest(horizontal, 900 - 280, top, 560)
    out[OUT_SOCIAL / "frontdor-linkedin-1584x396.svg"] = canvas(1584, 396, lock + slogan("no", 34, 900, top + lh + 28 + 26), NAME)

    # Facebook-cover 1640×624: alt innenfor midten, som også vises på mobil.
    lock, lh = nest(horizontal, 0, 0, 640)
    top = (624 - (lh + 36 + 40)) / 2
    lock, lh = nest(horizontal, 820 - 320, top, 640)
    out[OUT_SOCIAL / "frontdor-facebook-1640x624.svg"] = canvas(1640, 624, lock + slogan("no", 40, 820, top + lh + 36 + 30), NAME)

    for path, content in out.items():
        path.write_text(content)
    print(f"{len(out)} komposisjoner skrevet til brand-kit/og og brand-kit/social")


if __name__ == "__main__":
    main()
