Byrået heter nå **Frontdør**. Denne PR-en bytter navn, logo, domene og tekst overalt. Farger, fonter og designspråk er de samme.

> **Ikke merge før frontdor.no virker.** Kanonisk adresse, sidekart og delingsbilder peker allerede til https://frontdor.no. Merges den før domenet er koblet, mister delinger fra den gamle adressen bildet sitt. Sjekklisten utenfor koden: `docs/rebrand-sjekkliste.md`.

**Også med i PR-en:**
- **feat/motion:** felles bevegelsessystem.
- **feat/security:** tettere videresending i forhåndsvisningene, og oppdaterte utviklerverktøy.

Grenen bygger på feat/security, som ikke var i `main`.

## Endringer
- **Én kilde:** `src/content/brand.ts` har navn, juridisk navn, org.nr., domene, e-post, tagline, slagord og sted. Ingenting er hardkodet. `site` i `shared.ts` henter derfra.
- **Navnet:**
  - «Senay Studio» → Frontdør i norsk og engelsk tekst, chat-assistenten, manifest, 404-siden, forhåndsvisningsvakten, demo-galleriet, README og CLAUDE.md;
  - eieform «Frontdørs»;
  - pakkenavnet er `frontdor`.
- **Logoen** (`scripts/brand/make-logo.py`, rene SVG-er):
  - ikonet «Døra på gløtt», med en forenklet favicon-versjon;
  - ordmerket i Bodoni Moda (opsz 16, vekt 400), der «ø» er en dør med Bodonis egen skråstrek, og en versjon med vanlig «ø»;
  - liggende og stående lockup i lys og mørk.
- **Filer fra logoen** (`scripts/brand-assets.mjs`, sharp i devDependencies):
  - favicon.ico (16/32/48), icon.svg og apple-icon;
  - ikoner på 192 og 512 px og en maskerbar versjon;
  - delingsbilder per språk;
  - bilder til sosiale medier i `brand-kit/social/`.
- **Nettsiden:**
  - `<Logo variant="horizontal|stacked|wordmark|icon">` i menyen (vanlig «ø»), footeren, Om oss og 404-sidene;
  - alle S/-filer og gamle logoer er slettet;
  - slagordet «Kundene dømmer deg ved døra.» står under utsagnet på forsiden (bare norsk).
- **SEO:**
  - `metadataBase` https://frontdor.no;
  - titler og tittelmalen «%s | Frontdør»;
  - JSON-LD med Askøy og Bergen og uten adresse eller telefon;
  - nytt manifest.
- **Indeksering:** forhåndsvisninger og lokale bygg har noindex og `Disallow: /`, og bare produksjonen indekseres.
- **Delingsbilder:** ett fast bilde per språk (`public/og/frontdor-<språk>.png`) på hver side. Next-konvensjonen `opengraph-image` ga ikke bilde på sider med egne delingsdata.
- **Dokumentasjon:**
  - CLAUDE.md (med regelen «Navnet er Frontdør. Skal ikke byttes uten at Senay sier det eksplisitt»);
  - `brand-kit/README.md` (logoregler);
  - `docs/rebrand-sjekkliste.md`;
  - skjermbilder i `docs/screenshots/rebrand/`.

## TODO (ukjent, ikke gjettet)
- Juridisk navn «Frontdør Robiel» (etternavnet må bekreftes) og org.nr., når ENK er registrert.
- Engelsk slagord finnes ikke, og vises derfor ikke på /en.
- Engelsk tagline («Websites for businesses») og engelsk standardtittel er forslag.

## Usikkert
- Dør-«ø» er tydelig fra cirka 48 px. Under 32 px brukes vanlig «ø» (menyen), og ikonet viser døra.
- Gamle tilganger til forhåndsvisningene slutter å virke, fordi informasjonskapselen har nytt navn (`frontdor_preview`). Vakten er ikke slått på i dag.
- GitHub-repoet og Vercel-prosjektet heter fortsatt SenayWebStudios/senaywebstudios. Det endrer eieren selv (se sjekklisten).

## Testet
- `npx tsc --noEmit`, `npm run lint` og `npm run build` (146 sider): ingen feil.
- `scripts/motion-check.mjs` på mobil og PC: alt bestått.
- axe: 0 feil.
- Ingen sideveis scrolling fra 320 til 430 px.
- Språkskanning av 70 engelske sider: 0 treff (Frontdør og Askøy godtatt som egennavn).
- `npm audit --omit=dev`: 0, og CSP er uendret.
- Forhåndsvisningsvakten: 11 angrepsstier → «/».
- Alle 22 sjekkede sider har nøyaktig ett `og:image`.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_018beBiszZwVt5dJnbueonAy
