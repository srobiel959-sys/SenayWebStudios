# Overlevering – Frontdor

Skrevet 1.12.2026, da byrået (først «Senay Studio», så «Frontdør») skulle flytte til en egen Claude-konto og en egen GitHub-konto.
Oppdatert samme dag: eieren fortsetter foreløpig i den gamle kontoen. Navnet er nå **Frontdor** (uten ø) (grenen `feat/frontdor-norden`).
Oppdatert 4.12.2026: **lansering i Norge** (grenen `feat/lokal-lansering`). Budskapet er «Nettsider for bedrifter i hele Norge», lanseringsspråkene er norsk og engelsk, og svensk, dansk og finsk er bygget, men skjult. Prisene er endelige: 4 599 kr når siden går live + 799 kr/mnd, ingen binding.
Oppdatert 4.12.2026: **UX- og animasjonsfinpuss** (grenen `feat/ux-motion`). Alle animasjoner er gått gjennom mot 19 prinsipper (`docs/ux-revisjon.md`) og holdt innenfor faste grenser (se «Bevegelse» i `CLAUDE.md`). Menyen har fire punkter, kontaktskjemaet ender i et takk-panel, og opptak før og etter ligger i `docs/screenshots/ux-motion/`.
Oppdatert 6.12.2026: **premium-eksempler** (grenen `feat/premium-demoer`, ingen PR). Eksempelsidene har fem maler og egne skrifter og er hele sider. Om oss forteller om Senay med `[fyll inn: …]` der bare Senay vet svaret. Forsiden har et mørkt utstillingsvindu med ekte skjermbilder, og undersidene har en ny topp. Før og etter: `docs/screenshots/premium/`.
Oppdatert 8.12.2026: **revisjonen** (grenen `fix/revisjon`, PR mot `main`). Rettelsene etter sikkerhets-, personvern- og vilkårsrevisjonen og Senays beslutninger. Det som gjenstår, står i del 10.
Alt en ny Claude Code-økt trenger for å fortsette uten å spørre eieren, står her eller i filene det lenkes til.
Reglene i `CLAUDE.md` gjelder alltid foran dette dokumentet.

## 1. Hva er bygget

Nettsiden til Frontdor, et lite byrå som lager nettsider for bedrifter i hele Norge («Kundene dømmer deg ved døra.»).
Siden selger tjenesten og viser 30 oppdiktede eksempelbedrifter som demoer.

| Del | Hvor |
|---|---|
| Rammeverk | Next.js 16.4.6 (App Router), React 19.3.1, TypeScript, Tailwind CSS v4. Les `node_modules/next/dist/docs/` før du skriver Next-kode (se `AGENTS.md`) |
| Språk | Lanseringsspråk: norsk på `/` og engelsk på `/en`. Svensk (`/sv`), dansk (`/da`) og finsk (`/fi`) er bygget, men skjult med `publicLangs` i `src/lib/routes.ts` (noindex, ikke i sidekart, hreflang eller språkvelger). Hvert språk har sin egen rot-layout (`src/app/(no)`, `(en)`, `(sv)` …). Se «Språk» i `CLAUDE.md` |
| All tekst | `src/content/<språk>.ts` (samme oppbygning), `demos.<språk>.ts` og `chat.<språk>.ts`. Navn, domene, e-post, tagline og slagord: `src/content/brand.ts`. Priser per språk og felles tall: `src/content/shared.ts` |
| Sidene | `src/views/` (skrevet én gang, brukt på alle språk). `src/app/**/page.tsx` er tynne innganger med metadata; sv, da og fi deler `src/views/LocalRoute.tsx` |
| Eksempelsidene | `src/content/demos.ts` (30 bransjer, mal og skrift per bransje), `demo-groups.ts` (typer), `demo-copy.ts` (felles tekst). `src/components/demo/`: `templates.tsx`, `heroes/` (fem maler), `sections/`, `kit.tsx`, `DemoSite` (hele siden), `DemoPreview` (toppen, til forhåndsvisninger). Bilder i `public/demo/`, skjermbilder til forsiden i `public/shots/`. Se README |
| Om oss | `src/views/AboutView.tsx`, tekst i `about` i `src/content/<språk>.ts`. Tomrom `[fyll inn: …]` vises med `src/components/Fill.tsx` |
| Bransjesider | `/nettside-for/[slug]`, `/en/website-for/[slug]`, `/sv/hemsida-for/[slug]`, `/da/hjemmeside-til/[slug]`, `/fi/kotisivut/[slug]`, laget for Google |
| Chat-assistenten | Ferdige svar, ingen AI og ingen nøkkel: `src/content/chat-knowledge.ts`, `src/lib/chat-match.ts`, `src/components/ChatWidget.tsx` |
| Kontaktskjema | `src/components/ContactForm.tsx`. Åpner e-postprogrammet med meldingen ferdig skrevet (mailto); Senay valgte det 08.12.2026 i stedet for Formspree |
| Bevegelse | Felles system for siden og demoene: `src/lib/motion/`, `src/components/motion/` (regler i `CLAUDE.md`) |
| Logo og merkevare | `src/components/Logo.tsx`, `public/brand/`, `brand-kit/` (regler i `brand-kit/README.md`) |
| Delingsbilder | `public/og/frontdor-<språk>.png`, lagt på hver side av `src/lib/meta.ts` |
| SEO | `src/lib/meta.ts`, `src/lib/schema.ts` (JSON-LD), `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts` |
| Sikkerhetshoder | `next.config.ts` (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) |
| Forhåndsvisningssperra | `src/proxy.ts`, `scripts/preview-link.mjs` (se del 7) |

Skript i `scripts/`:
- `demo-photos.mjs` kjører før `dev` og `build`.
- `check-blanks.mjs` kjører før `build`: lister `[fyll inn: …]` og stopper produksjonsbygget på Vercel så lenge det finnes ett.
- `demo-shots.mjs` tar skjermbildene i utstillingsvinduet (mot et ferdig bygg). Med `--check` (i `prebuild`) sier den fra når de er gamle.
- `motion-check.mjs` tester bevegelsesreglene.
- `preview-link.mjs` lager engangslenker.
- `playwright-mcp.sh` starter nettleserverktøyet.
- `brand/make-identity.py` og `brand-assets.mjs` lager logoen og alle filene som lages av den (`brand/make-logo.py` er den gamle logoen, bare arkiv).

## 2. Kom i gang og testing

```bash
npm install
npm run dev                      # http://localhost:3000
npx tsc --noEmit && npm run lint && npm run build
pkill -f next-server; npx next start -p 3200 &   # lokal produksjonsbygg; stopp gamle servere først
node scripts/motion-check.mjs    # bevegelse: uten JS, redusert bevegelse, alt synlig, parallakse, sideoverganger
node scripts/privacy-check.mjs   # personvern: 0 informasjonskapsler, 0 tredjeparter, bare frontdor:skisse etter byggeren
node scripts/redirect-check.mjs  # vakten: starter selv en server (port 3210) og prøver 22 farlige «next»
```

- **Andre testskript ligger i arkivet** (`testskript/`, se del 9):
  - brukerflyt (`flow`);
  - layout og axe (`rest`, `axedemo`);
  - smale skjermer (`small`);
  - språkskanning (`norsk`).

  De forventer en server på port 3200 og Playwright installert globalt: `NPM_ROOT=$(npm root -g) node <skript>`.
- **Lighthouse (mobil):** ta median av minst tre kjøringer. Én kjøring svinger ±3–4 poeng. Målt 6.12.2026: `/` 95, `/en` 95, `/priser` 96, `/demo/frisor` 93, `/om` 96.

## 3. Grener og pull requests

Sist sjekket mot GitHub 29.11.2026. Etter det har ikke denne kontoen hatt tilgang.

| Gren | Siste commit | Status |
|---|---|---|
| `main` | cd57293 | Produksjon på senaywebstudios.vercel.app. Har PR #1–#8. **Viser fortsatt det gamle navnet Senay Studio og den gamle logoen**, og er åpen for alle |
| `feat/motion` | d8501d0 | Ferdig og testet, ingen PR, ikke gjennomgått av eieren. Ligger også i `feat/security` |
| `feat/security` | 7bc7d1c | Ferdig og testet, ingen PR, ikke gjennomgått. Inneholder `feat/motion`: bevegelsessystemet, tettere videresending i `src/proxy.ts` og oppdaterte utviklerverktøy |
| `rebrand/frontdor` | 77695bb | **Bare i overleverings-bundlen** (ikke på GitHub ennå). Ferdig og testet, ingen PR. Bygger på `feat/security`. Navnebyttet til «Frontdør», ny logo, ikoner, delingsbilder, SEO og dokumentasjon |
| `chore/overlevering` | dd4bf7a | **Bare i overleverings-bundlen.** Dette dokumentet, ny topptekst i CLAUDE.md og ferdige PR-tekster. Bygger på `rebrand/frontdor` |
| `feat/frontdor-norden` | a247252 | På GitHub, PR #9 mot `main` (ikke merget). Navnet Frontdor uten ø, svensk, dansk og finsk, språkvelger, priser per språk, den offisielle logoen, Manrope og Inter, og ærlig psykologi. Bygger på `chore/overlevering` |
| `feat/lokal-lansering` | 16bf8dc | PR #10 mot `feat/frontdor-norden` (ikke merget). Lansering i Norge: «i hele Norge», bare norsk og engelsk synlig, ingen andre valutaer, eksempler merket, like priser. Se `docs/pr-tekster/lokal-lansering.md` |
| `feat/ux-motion` | (denne) | PR mot `feat/lokal-lansering` (ikke merget). UX- og animasjonsfinpuss: kortere og roligere overganger, hero bare første gang, meny med fire punkter, FAQ med høydeovergang, takk-panel, 44 px trykkflater og synlig fokusring. Se `docs/pr-tekster/ux-motion.md` |
| `feat/premium-demoer` | (denne) | Ingen PR, ikke gjennomgått av eieren. Bygger på `feat/ux-motion`. Fem maler og egne skrifter i eksemplene, Om oss med Senays historie og tomrom, utstillingsvindu på forsiden og ny topp på undersidene |
| `feat/ai-chat` | a679370 | Merget (PR #6–#8). Kan slettes |
| `feat/nettside`, `feat/salg-og-priser`, `feat/finpuss`, `feat/pakke-og-illustrasjoner`, `fix/sikkerhet` | – | Merget (PR #1–#5). Kan slettes |
| `feat/ny-logo-senay-studio` | ce8dee5 | Ligger i `main` uten egen PR. Gammel logo, erstattet av Frontdor. Kan slettes |

**Åpne PR-er:** PR #9 (`feat/frontdor-norden` → `main`), PR #10 (`feat/lokal-lansering` → `feat/frontdor-norden`) og PR-en for `feat/ux-motion` (→ `feat/lokal-lansering`). PR #1–#8 er merget.

**Anbefalt merge-rekkefølge** (merge alltid først når eieren har sagt et klart ja; `main` går rett i produksjon):
1. `feat/security` → `main` (bevegelse + sikkerhet; inneholder `feat/motion`).
2. `rebrand/frontdor` → `main`, **først når frontdor.no virker**. Kanonisk adresse, sidekart og delingsbilder peker allerede dit.
3. `chore/overlevering` → `main`, eller sammen med rebranden.
4. `feat/frontdor-norden` → `main` (inneholder alt over). Enklest er å la denne erstatte PR 2 og 3.
5. `feat/lokal-lansering` → `feat/frontdor-norden` før punkt 4, så alt går samlet til `main`.
6. `feat/ux-motion` → `feat/lokal-lansering` før punkt 5.

### Få grenene opp på GitHub fra den nye kontoen
Eieren har filen `frontdor-overlevering.bundle` (begge grenene). I en økt der GitHub er koblet til riktig konto:

```bash
gh api user --jq .login                       # må være eierens nye konto
git fetch origin feat/security                # bundlen forutsetter commit 7bc7d1c
git fetch /sti/til/frontdor-overlevering.bundle rebrand/frontdor:rebrand/frontdor chore/overlevering:chore/overlevering
git push -u origin rebrand/frontdor chore/overlevering
# PR-er (gh porcelain virker ikke i skyøktene; bruk REST). Ikke merge.
gh api -X POST repos/<eier>/<repo>/pulls -f title='Rebrand: Senay Studio → Frontdor' -f head=rebrand/frontdor -f base=main -F body=@docs/pr-tekster/rebrand-frontdor.md
gh api -X POST repos/<eier>/<repo>/pulls -f title='Overlevering: Frontdor til egen konto' -f head=chore/overlevering -f base=rebrand/frontdor -F body=@docs/pr-tekster/overlevering.md
```

Overleverings-PR-en går mot `rebrand/frontdor`, så den bare viser dokumentene. Når rebranden er merget og grenen slettet, flytter GitHub den til `main`.
Er repoet overført til ny eier eller fått nytt navn, bytt `<eier>/<repo>`, og sjekk `git remote -v`.

## 4. Åpne oppgaver
- **Om oss:** fyll ut `[fyll inn: …]` (Senays historie, Base, Bakgrunn og Startet, på alle språk) og send et portrett (`brand.portrait`, helst 1200 × 1500). `npm run build` lister hva som mangler, og produksjonsbygget på Vercel stopper til alt er fylt ut.

**Eieren (utenfor koden).** Mer detaljer i `docs/rebrand-sjekkliste.md`.
- **Domene og e-post:**
  - kjøp frontdor.no og koble den i Vercel (frontdør.no trengs ikke lenger, siden navnet er uten ø);
  - e-post: den offentlige adressen er `post.frontdor@gmail.com` (`brand.email`). E-post på domenet (`post@frontdor.no`) er valgfritt senere; da byttes adressen i `src/content/brand.ts`.
- **Firma:** registrer ENK «Frontdor Robiel» (bekreft navnet), og legg juridisk navn, org.nr. og adresse i `src/content/brand.ts` (`legalName`, `orgNr`, `address`).
- **Kontaktskjemaet** bruker e-post (mailto), bestemt 08.12.2026. Formspree tas ikke i bruk.
- **Personvernsiden:** les den gjennom.
- **Den åpne adressen:** bestem om senaywebstudios.vercel.app skal være åpen fram til lansering. Den viser det gamle navnet.
- **Navn på GitHub og Vercel:**
  - overføring til ny GitHub-konto;
  - nytt navn på repoet og Vercel-prosjektet (`frontdor`);
  - koble Vercel til repoet på nytt hvis koblingen brytes.
- **Ny Claude-konto:**
  - koble GitHub (sjekk at det er riktig konto, se del 8);
  - koble Vercel-connectoren;
  - sett opp skymiljøet (del 8).
- **Arkivet:** lag et privat repo `frontdor-arkiv` og legg inn arkivet fra `frontdor-arkiv.bundle` (del 9).
- **Valgfritt:**
  - Upstash Redis for engangslenker (del 7);
  - gratis nøkkel til Context7 og Pexels.

**Eieren må bestemme (koden er klar):**
- **Adresse** (`brand.address`) og **telefon**: legges inn når de er bestemt. Adressen vises da i bunnen, på kontaktsiden og i JSON-LD.
- **Svensk, dansk og finsk vises igjen** når det finnes kunder der og en morsmålsleser: legg språket i `publicLangs`, skriv om teksten til det lokale budskapet og legg inn priser i SEK, DKK og EUR i `priceTable` i `src/content/shared.ts`.
- **Slagord på engelsk, svensk, dansk og finsk:** forslagene står i `src/content/brand.ts` og vises ikke før de er godkjent.
- **Tagline og standardtittel** på engelsk, svensk, dansk og finsk er forslag.
- **Morsmålsleser:** svensk, dansk og finsk skal leses av en med språket som morsmål før de vises.
- **Samisk:** strukturen er klar (se «Språk» i `CLAUDE.md`). Trenger en oversetter og `latin-ext` i fontene.

## 5. Kjente feil og svakheter
- **npm audit:** 0 i alt og 0 med `--omit=dev` (08.12.2026, etter `npm audit fix` for cross-spawn og minimatch i eslint-verktøyene). Aldri `npm audit fix --force` uten å spørre.
- **Lighthouse mobil** ligger rundt 95 på `/` og `/en` etter at eksempeldataene ble flyttet ut av nettleserpakken (184 kB JavaScript ved oppstart, ned fra 240). All JavaScript ved oppstart teller (se bevegelsesreglene i `CLAUDE.md`).
- **FAQ-animasjonen** bruker `::details-content`, som Chromium støtter. Safari og Firefox uten støtte åpner og lukker straks, uten animasjon (ingen feil).
- **Utenfor merkevarefargene:** Google-historien på forsiden har en blå markering (#3b82f6) og en mørk gradient på telefonrammen, og eksempelsidene har en grønn «åpent»-prikk. Ikke endret i UX-finpussen (oppgaven gjaldt bevegelse, ikke farger). Eieren bør bestemme om de skal bli navy/sølv.
- **Forhåndsvisningssperra er bare testet lokalt** mot en etterligning av Upstash, aldri mot en ekte database.
- **Informasjonskapselen heter nå `frontdor_preview`.** Gamle tilganger er ugyldige. Vakten er ikke slått på, så ingen merker det.
- **I nedskalerte forhåndsvisninger** (bransjesidene, byggeren på forsiden) blir elementer som er klippet bort av rammen stående skjult. Det er ufarlig, siden de aldri sees.
- **CSP bruker `script-src 'unsafe-inline'`** med vilje: en nonce ville gjort alle sider dynamiske.
- Eksempelbedriftene og detaljene deres er oppdiktet og merket som det. Ikke legg inn ekte anmeldelser, tall eller kundelogoer uten at eieren gir dem.

## 6. Miljøvariabler (bare navn – verdiene ligger i Vercel, aldri i koden)

| Navn | Brukes i | Merk |
|---|---|---|
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | `src/proxy.ts`, `scripts/preview-link.mjs` | Upstash Redis for engangslenker. Settes av Upstash-integrasjonen i Vercel |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | samme | Alternative navn for de to over |
| `PREVIEW_ACCESS_SECRET` | `src/proxy.ts` | **Påkrevd når vakten er på** (minst 32 tegn, 32 tilfeldige byte, bare *Preview*, merket *Sensitive*). Signerer tilgangskapselen. Mangler den, slipper ingen inn. Ny verdi trekker tilbake alle tilganger |
| `PREVIEW_ACCESS_GATE` | `src/proxy.ts` | `on` skrur på vakten lokalt, til testing |
| `NEXT_PUBLIC_FORMSPREE_ID` | `ContactForm.tsx` | Ikke i bruk (mailto valgt 08.12.2026). Offentlig skjema-ID, ikke en hemmelighet |
| `VERCEL_ENV`, `NEXT_PUBLIC_VERCEL_ENV` | `src/proxy.ts`, `RootShell.tsx`, `robots.ts` | Settes av Vercel. `production` indekseres; alt annet får noindex og `Disallow: /` |
| `NODE_ENV` | `next.config.ts` | Standard |
| `BASE`, `NPM_ROOT`, `SP` | testskriptene | Bare lokalt: serveradresse, global npm-mappe og mappe for skjermbilder |

Hemmeligheter hører aldri hjemme i `NEXT_PUBLIC_`-variabler eller i koden. `.env*` er utelatt fra git.

## 7. Forhåndsvisningssperra (`src/proxy.ts`)

**Hva den gjør:**
- Forhåndsvisningene på Vercel (`VERCEL_ENV=preview`) kan lukkes bak engangslenker. Produksjonen påvirkes aldri.
- Vakten er **bare på når databasen finnes** (Upstash-variablene er satt). Til da beskytter Vercel Authentication forhåndsvisningene: eieren ser dem ved å logge inn på Vercel.

**Slik virker en lenke:**
1. En lenke ser slik ut: `https://<forhåndsvisning>/en?access=<id>`. `<id>` er 32 heksadesimale tegn, lagret i Redis med utløpstid.
2. Når lenken åpnes (GET), vises bare en bekreftelsesside, og ingenting brukes opp. Chat-apper som henter lenken for å lage forhåndsvisning, ødelegger den derfor ikke.
3. Først når knappen trykkes (POST til `/preview-access`), brukes lenken opp med `GETDEL`. Det er atomisk, så bare én får tilgang.
4. Nettleseren får informasjonskapselen `frontdor_preview`, signert med HMAC-SHA256, som gir tilgang i 24 timer.
5. Videresendingen etterpå går gjennom `safePath` og `sameOriginUrl`: samme origin, ingen `\` og ingen kontrolltegn, og stien sjekkes på nytt etter at den er løst opp (en sti som begynner med `//` gir «/»). Ellers til «/». `scripts/redirect-check.mjs` prøver 22 varianter, blant dem `/..//evil.example`, som slapp gjennom før 08.12.2026 (SEC-01).
6. Kapselen signeres med `PREVIEW_ACCESS_SECRET`. Mangler den, eller er den under 32 tegn, låser vakten: knappen svarer «ikke satt opp» uten å bruke opp lenken, og ingen kapsel godtas.
7. Feilsider (brukt, utløpt, mangler oppsett) er tospråklige, har noindex og en streng CSP.

**Oppsett i Vercel** (én gang):
1. Storage → Create Database → Upstash (Redis), gratisnivået. Koble den til prosjektet, minst for Preview.
2. Legg inn `PREVIEW_ACCESS_SECRET` for Preview (se tabellen i del 6 og README).
3. Bygg forhåndsvisningen på nytt.
4. Slå deretter av Settings → Deployment Protection → Vercel Authentication. **Gjør det i den rekkefølgen**, ellers står forhåndsvisningene åpne.

**Lage en lenke** (verdiene fra Storage → databasen → `.env.local`; lenken utløper etter oppgitt antall timer):
```bash
KV_REST_API_URL=… KV_REST_API_TOKEN=… node scripts/preview-link.mjs https://<forhåndsvisning>.vercel.app /en 24
```
**Trekke tilbake alle tilganger:** sett en ny `PREVIEW_ACCESS_SECRET` og bygg på nytt.
**Teste lokalt:** `node scripts/redirect-check.mjs` etter `npm run build`. Skriptet starter selv `next start` med `PREVIEW_ACCESS_GATE=on`, en tilfeldig nøkkel og en etterligning av Upstash i minnet. Til andre tester ligger en frittstående etterligning i arkivet som `testskript/ux/mock-redis.mjs`.

## 8. Eksterne tjenester og oppsett

| Tjeneste | Brukes til | Status |
|---|---|---|
| GitHub | Koden (offentlig repo) | Flyttes til eierens nye konto |
| Vercel | Drift: `main` → produksjon, andre grener → forhåndsvisning | Prosjekt `senaywebstudios`, team srobiel959-7457s-projects. Får nytt navn |
| Upstash Redis (via Vercel Storage) | Engangslenker | Ikke satt opp |
| Formspree | (Kontaktskjemaet) | Ikke i bruk: skjemaet åpner e-postprogrammet (bestemt 08.12.2026) |
| Google Fonts via `next/font` | Manrope og Inter (Bodoni Moda bare i serif-eksemplene) | Lastes ned ved bygg og serveres fra siden selv, så besøkende kontakter aldri Google |
| Higgsfield | Har laget eksempelbildene | Originalene ligger i arkivet. Nesten tom for kreditter |
| Pexels | Planlagt gratis bildekilde | Venter på nøkkel |

Ingen analyse, sporing eller informasjonskapsler for besøkende, og ingen AI i chatten.

**Skymiljø for Claude Code** i den nye kontoen:
- **Nettverk:**
  - begrenset tilgang, med pakkeregistre og MCP-servere tillatt;
  - tillatte adresser: `mcp.context7.com`, og den åpne nettadressen for å lese sikkerhetshoder (`frontdor.no` når den finnes);
  - når Pexels tas i bruk, også `api.pexels.com` (med nøkkel som nettverkshemmelighet: header `Authorization`, uten prefiks) og `images.pexels.com`.
- **MCP:** `.mcp.json` har Playwright (nettleser for skjermbilder) og Context7 (dokumentasjon; trenger en gratis nøkkel som nettverkshemmelighet for `mcp.context7.com`).
- **GitHub-konto:** skyøkter bruker den GitHub-kontoen som er koblet til i Claude. Sjekk med `gh api user --jq .login` før push. Det var en feilkobling til en annen konto som stoppet pushen i den gamle kontoen.
- **gh:** porcelain (`gh pr`, `gh repo`) virker ikke i skyøktene. Bruk `gh api` (REST).

## 9. Utenfor repoet
- **`frontdor-arkiv.bundle`** (324 MB, eieren har filen). Et git-repo med:
  - prosjektlogg, planer og oppsett av skymiljøet;
  - sidene fra den gamle claude.ai-kontoen (statusrapport, logoarbeid, Idébanken, bildeprompter, utplassering);
  - Higgsfield-originalene;
  - skjermbilder, testskript, målinger og skjermopptak.

  Legg det i et privat repo: `git clone frontdor-arkiv.bundle frontdor-arkiv && cd frontdor-arkiv && git remote set-url origin <nytt privat repo> && git push -u origin arkiv`.
- **`frontdor-overlevering.bundle`:** grenene `rebrand/frontdor` og `chore/overlevering` (del 3).
- **Sidene på den gamle Claude-kontoen** (statusrapporten osv.) og en privat side «Frontdør-overføring» (gammelt navn) blir liggende der. Kopier av innholdet ligger i arkivet og i bundlen.

## 10. Revisjonen (desember 2026)

Sikkerhets-, personvern- og vilkårsrevisjonen (6.12.2026) konkluderte med **ikke klar for lansering**. Koden holdt seg godt: ingen hemmeligheter i koden, i historikken eller i bygget, ingen informasjonskapsler, ingen tredjeparter og ingen analyse. Det som manglet, var mest juridisk og driftsmessig. Selve rapporten ligger utenfor repoet (eieren har den).

**Rettet i `fix/revisjon`** (én commit per punkt; Senays beslutninger for A8–A12 er fra 8.12.2026):

| Punkt | Funn | Hva |
|---|---|---|
| A1 | SEC-01 | Vakten sender aldri videre til et annet nettsted (`/..//evil.example`). `scripts/redirect-check.mjs` |
| A2 | SEC-03 | `PREVIEW_ACCESS_SECRET` er påkrevd; uten den slipper ingen inn |
| A3 | PRIV-03 | Inntoningen lagrer ingenting (`frontdor:intro` er borte) |
| A4 | SEC-06 | `npm audit fix`: 0 sårbarheter |
| A5 | LEG-03 | Selgeropplysninger: adresse og mva-status i `brand.ts`, vist i bunnen og på kontaktsiden når de er fylt ut |
| A6 | – | `scripts/privacy-check.mjs` |
| A7 | – | Denne dokumentasjonen |
| A8 | PRIV-01, -02, -04, -05 | **Bare utkast:** `docs/personvern-utkast.md`. Siden er ikke endret før advokaten har lest det (B4) |
| A9 | LEG-02 | «Frontdor er ikke mva-registrert.» ved alle priser (`m.vat`) |
| A10 | LEG-07 | Domenet: kunden kjøper og betaler det selv, Frontdor setter det opp gratis (`domainNote`) |
| A11 | LEG-04, -06, -09 | Små endringer inntil 1 time per måned, «vanligvis» foran leveringstidene, bare bedrifter med org.nr. |
| A11 | LEG-05 | Ved oppsigelse: kopi av den ferdige siden og gratis overlevering innen 14 dager |
| A12 | LEG-01 | **Bare utkast:** `docs/vilkar-utkast.md`, med alle beslutningene og en tabell over løftene på siden og punktene i vilkårene. Ingen vilkårsside før advokaten har lest det (B4) |

**Ikke gjort, med vilje:**
- **A13 (SEC-02):** CSP uten `'unsafe-inline'`. Valgfritt; venter på ja.
- **SEC-04:** skjemaet har ingen egen spam- eller hastighetsgrense. Gjelder bare hvis Formspree eller en egen skjemarute tas i bruk.
- **SEC-05:** `TRACE` gir 500 på den lokale serveren. Bare til informasjon; ikke testet på Vercel.

**For Senay (utenfor koden):**

| | Hva | Når |
|---|---|---|
| B1 | Ta den gamle «Senay Studio»-siden ned, eller lukk den i Vercel. Den er åpen og indekseres | Nå |
| B2 | Betalt Vercel-plan (Hobby er bare for ikke-kommersiell bruk og har ingen databehandleravtale), eller en annen vert | Før lansering |
| B3 | Registrer ENK med etternavnet i navnet, og send juridisk navn, org.nr. og adresse | Før lansering |
| B4 | Advokat leser utkastene til personvernerklæring og vilkår | Før første betalende kunde |
| B5 | Regnskapsfører: mva-registrering og hvordan prisene skal vises når den kommer | Før lansering |
| B6 | Sett `PREVIEW_ACCESS_SECRET` i Vercel (Preview, Sensitive) før vakten slås på | Med A2 |
| B7 | Ved flytting til egen GitHub-konto: gjør repoet privat (eller fjern interne dokumenter) og beskytt `main` | Ved flyttingen |
| B8 | Bedriftspostkasse med databehandleravtale (f.eks. på frontdor.no) i stedet for vanlig Gmail | Før lansering, eller når domenet kobles |
| B9 | Tofaktor og gjenopprettingskoder på GitHub, Vercel, Google og domeneregistraren | Nå |
| B10 | En side om sikkerhetskopier, gjenoppretting og hvordan hver konto hentes tilbake | Før lansering |
| B11 | Fyll ut `[fyll inn: …]` og send portrett. Produksjonsbygget stopper til det er gjort | Før lansering |
| B12 | Bekreft lisensen for eksempelbildene | Før lansering |
| B13 | Sjekk Vercel og Google på dataprivacyframework.gov og si fra om resultatet (til personvernerklæringen) | Med B4 |

**Når konklusjonen kan endres:** når A1–A7 er slått sammen og B1–B5 og B11 er gjort, kan siden revideres på nytt for «klar med forbehold».
