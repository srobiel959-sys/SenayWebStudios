# FRONTDOR – logo og merkevare

Logoen er Senays: den geometriske døra og ordmerket **FRONTDOR** i Manrope Medium (500), med taglinen i Manrope SemiBold (600).
- I løpende tekst skrives navnet «Frontdor» (uten ø).
- Symbolet er målt i Senays merkevareark og ikke tegnet på nytt.
- Alle filer lages av skript (se nederst), så de blir like hver gang. Rediger aldri SVG-ene for hånd.

Merkevaremanualen med alle bruksområdene: https://claude.ai/artifact/WjH4VQUxvbtSeFCE9a3don

## Filene (`identitet/`)

| Fil | Bruk |
|---|---|
| `frontdor-logo-lys.svg` / `frontdor-logo-mork.svg` | Hovedlogoen med tagline, på hvit og på navy bunn (med luft rundt) |
| `frontdor-logo-navy-solv.svg` / `frontdor-logo-hvit-solv.svg` | Samme uten bakgrunn: navy på lys bunn, hvit på mørk bunn |
| `frontdor-logo-mono-navy.svg` / `frontdor-logo-mono-hvit.svg` | Én farge: stempel, gravering, trykk i én farge. Mellomrommene er hull, så de virker på alle bunner |
| `frontdor-kompakt-navy.svg` / `frontdor-kompakt-hvit.svg` | Symbol + FRONTDOR uten tagline: menyer, små flater, e-postsignatur |
| `frontdor-symbol-*.svg` | Bare døra: profilbilder, stempel, når navnet står like ved |
| `frontdor-favicon.svg` | Symbolet på navy med bredere mellomrom, til 16–48 px |
| `frontdor-app-ikon.svg` | App-ikon (helt ut i kantene; systemet runder av selv) |
| `png/` | Alle logoene som PNG (2400 px bred, symbolene 1024 px), og ikonet i 16–512 px |
| `og/` | Kildene til delingsbildene på nettsiden (1200×630), ett per språk |
| `sosiale/` | Profilbilde 1080×1080, Instagram 1080×1350, LinkedIn 1584×396, Facebook 1640×624 (SVG + PNG) |

Nettsiden bruker kopier i `public/brand/` (samme skript):
- `frontdor-kompakt-*`;
- `frontdor-logo-<navy|hvit>-<språk>` (taglinen på språket);
- `frontdor-symbol-*`;
- favicon og app-ikoner.

`logo/`, `og/` og `social/` direkte i `brand-kit/` er den gamle logoen (Bodoni-ordmerket fra november 2026). De ligger som arkiv og skal ikke brukes.

## Farger og skrift

| | |
|---|---|
| Deep Navy (hovedfarge) | `#071831` |
| Pure White (bakgrunn og kontrast) | `#FFFFFF` |
| Silver Grey (aksent) | `#A6A9B0` |
| Ordmerket | Manrope Medium (500), store bokstaver, åpen sperring |
| Taglinen | Manrope SemiBold (600), store bokstaver, sperret til samme bredde som ordmerket |
| Overskrifter på nettsiden | Manrope SemiBold (600), litt tett sperring (−0,025 em) |
| Brødtekst på nettsiden | Inter |

**Farger i logoen:**
- Logoen finnes bare i navy, hvitt og sølv.
- Bruk navy på lys bunn, og hvitt på navy eller mørke bilder.
- Sølv er aksentfargen: det bakre planet i døra, taglinen, slagordet i delingsbildene, streker og detaljer.
- Sølv har bare 2,3:1 kontrast mot hvitt. Bruk det derfor ikke til tekst på hvit bunn, utenom i selve logoen.

## Størrelse og luft

- **Minste størrelse:**
  - logoen med tagline: 240 px bred på skjerm, 40 mm på trykk; under det blir taglinen uleselig, så bruk den kompakte logoen;
  - den kompakte logoen: 24 px høy;
  - symbolet: 16 px, og da favicon-versjonen.
- **Luft rundt:** minst halve høyden til døra, på alle sider. Ingen tekst, kanter eller bilder innenfor.
- **Plassering:** helst på rolig bakgrunn. På bilder bare der bildet er rolig og kontrasten er minst 4,5:1.

## Ikke gjør dette

- Ikke strekk eller klem logoen. Skaler alltid med låst forhold mellom bredde og høyde.
- Ikke bytt farger, legg på fargeoverganger eller bruk andre farger enn navy, hvitt og sølv.
- Ikke legg skygge, glød, omriss eller 3D-effekter på logoen.
- Ikke flytt, roter eller bytt plass på symbol og ordmerke, og ikke endre avstanden mellom dem.
- Ikke skriv navnet i en annen font og kall det logo.

## Lage filene på nytt

```bash
python3 scripts/brand/make-identity.py   # SVG-ene, public/brand/ og logo-sizes.generated.ts
                                         # (krever shapely, fonttools, uharfbuzz og brotli; Manrope ligger i scripts/brand/fonts/)
node scripts/brand-assets.mjs            # PNG, favicon.ico, app-ikoner, delingsbilder og sosiale medier (sharp)
```

Taglinen per språk står i `TAGLINES` i `make-identity.py`. Slagordet i delingsbildene står i `SLOGAN` (bare norsk til Senay har godkjent de andre).
