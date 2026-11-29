# Frontdør – logo og merkevare

Logoen har to deler: ikonet **«Døra på gløtt»** og ordmerket **Frontdør**, der «ø» er en liten dør.
Alle filer er laget av skript (se nederst), så de er nøyaktig like hver gang. Rediger aldri SVG-ene for hånd.

## Filene

Navn på varianter: `-light` er til **lys** bakgrunn (mørkeblå logo), `-dark` er til **mørk** bakgrunn (krem logo).
Filer uten endelse er det samme som `-light`.

| Fil | Bruk |
|---|---|
| `logo/frontdor-lockup-horizontal-*.svg` | Hovedlogoen: ikon + ordmerke på én linje. Nettsider, e-post, dokumenter |
| `logo/frontdor-lockup-horizontal-plain-*.svg` | Samme med vanlig «ø». Små størrelser (under cirka 32 px høyde), f.eks. menyen |
| `logo/frontdor-lockup-stacked-*.svg` | Ikon over ordmerke + «NETTSIDER FOR BEDRIFTER». Når det er god plass: footer, forsider, plakater |
| `logo/frontdor-lockup-stacked-en-*.svg` | Samme med engelsk tagline («WEBSITES FOR BUSINESSES», ikke bekreftet ennå) |
| `logo/frontdor-wordmark-*.svg` | Bare ordmerket, med dør-«ø» |
| `logo/frontdor-wordmark-plain-*.svg` | Bare ordmerket, vanlig «ø». Små størrelser og løpende tekst |
| `logo/frontdor-icon-*.svg` | Bare ikonet |
| `logo/frontdor-icon-favicon.svg` | Forenklet ikon på mørkeblå: favicon og alt under 32 px |
| `logo/frontdor-app-icon.svg`, `frontdor-maskable-icon.svg` | App-ikoner (helt ut i kantene; systemet runder av) |
| `logo/*.png` | Logoene som PNG (1600 px bred) der SVG ikke går |
| `og/` | Kildene til delingsbildene (1200×630) på nettsiden |
| `social/` | Profilbilde 1080×1080, Instagram 1080×1350, LinkedIn 1584×396, Facebook 1640×624 (SVG + PNG) |

## Farger og fonter

| | |
|---|---|
| Navy | `#071630` |
| Krem | `#FAF8F5` |
| Ordmerke og overskrifter | Bodoni Moda (optisk størrelse 16, vekt 400) |
| Tagline og tekst | Jost (tagline: vekt 500, store bokstaver, bokstavavstand 0.2em) |

Logoen finnes bare i navy og krem. Bruk navy på lys bakgrunn og krem på navy eller mørke bilder.

## Størrelse og luft

- **Minste størrelse:**
  - liggende logo: 24 px høy på skjerm, 8 mm på trykk; under 32 px høyde brukes `plain`;
  - ikonet: 16 px, og da favicon-versjonen;
  - stående logo: 120 px bred.
- **Luft rundt:** minst høyden til døra i ikonet delt på to, på alle sider. Ingen tekst, kanter eller bilder innenfor den.
- **Plassering:** helst på rolig bakgrunn. På bilder: bare der bildet er rolig og kontrasten er minst 4.5:1.

## Ikke gjør dette

- Ikke strekk eller klem logoen. Skaler alltid med låst forhold mellom bredde og høyde.
- Ikke bytt farger, legg på fargeoverganger eller bruk andre farger enn navy og krem.
- Ikke legg skygge, glød, omriss eller 3D-effekter på logoen.
- Ikke flytt, roter eller bytt plass på ikon og ordmerke, og ikke endre avstanden mellom dem.
- Ikke skriv navnet i en annen font og kall det logo. I løpende tekst skrives navnet bare «Frontdør».
- Ikke bruk dør-«ø» så lite at døra blir en flekk. Bruk `plain`.

## Lage filene på nytt

```bash
npm run build                        # henter fontene til .next/static/media
python3 scripts/brand/make-logo.py   # SVG-ene (krever fonttools, uharfbuzz og brotli)
node scripts/brand-assets.mjs        # PNG, favicon.ico, app-ikoner, delingsbilder og sosiale medier (sharp)
```
