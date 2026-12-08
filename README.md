# Frontdor

Nettsiden til Frontdor ([frontdor.no](https://frontdor.no), ikke koblet til ennå) – Next.js (App Router), TypeScript og Tailwind CSS, klar for Vercel.
Navn, domene, e-post og slagord står ett sted: `src/content/brand.ts`.

## Kom i gang

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Struktur

- **Språk:** norsk på `/` og engelsk på `/en` er lanseringsspråkene. Svensk (`/sv`), dansk (`/da`) og finsk (`/fi`) er bygget, men skjult (`publicLangs` i `src/lib/routes.ts`: noindex, ikke i sidekart eller språkvelger). Hvert språk har sin egen rot-layout (`src/app/(no)`, `src/app/(en)`, `src/app/(sv)` …), så `<html lang>` alltid er riktig. Se «Språk» i CLAUDE.md.
- `src/content/<språk>.ts` (no, en, sv, da, fi) – **all tekst**, med samme oppbygning (typen `Content`). `src/content/brand.ts` – navn, domene, e-post, org.nr., tagline og slagord per språk. `src/content/shared.ts` – priser per språk (`priceTable`, `money()`) og felles tall.
- `src/content/demos.ts` – de 30 eksempelbedriftene (alle oppdiktet), med mal og skrift per bedrift. `demo-groups.ts` har typene (liten nok til å lastes i nettleseren), og `demo-copy.ts` den felles teksten i eksemplene på alle språk. Se «Eksempelsidene» under.
- `src/views/` – sidene, skrevet én gang og brukt på alle språk. `src/app/(no|en)/…/page.tsx` er tynne innganger med metadata; sv, da og fi bruker én felles rute (`src/views/LocalRoute.tsx`).
- `src/lib/routes.ts` – språkene, adressene på hvert språk og språkvelgeren (`translatePath`).
- `src/components/` – felles deler: `Header`, `Footer`, `PageHero`, `PricingCards`, `AgencyCompare`, `Faq`, `CtaBand`, `motion/` (felles bevegelse, se CLAUDE.md) og `demo/` (eksempelsidene: maler, seksjoner, galleri og forhåndsvisning).
- `public/brand/` – logofilene til nettsiden. `brand-kit/` – hele logopakken med regler (`brand-kit/README.md`), bilder til sosiale medier og kildene. Deep Navy #071831 · Pure White #FFFFFF · Silver Grey #A6A9B0.
- Logoen lages av `scripts/brand/make-identity.py` (SVG) og `scripts/brand-assets.mjs` (PNG, favicon, delingsbilder). Regler i `brand-kit/README.md`.

## Bilder til eksempelsidene

Legg bildene i `public/demo/` med disse navnene, så kobles de til automatisk ved neste bygg (`scripts/demo-photos.mjs` kjøres før `dev` og `build`):

- `<slug>-hero.jpg` – toppbildet, liggende 16:9
- `<slug>-om.jpg` – ved «Om oss», stående 4:5
- `<slug>-detalj.jpg` – ved tjenester og priser, kvadratisk 1:1

`<slug>` er bransjen i adressen, f.eks. `frisor`, `pizzeria`, `bilverksted` (se `src/content/demos.ts`). Mangler et bilde, får rammen en flate i eksempelets farge.

## Eksempelsidene

Hver av de 30 bedriftene bruker én av fem maler (`template` i `src/content/demos.ts`) og én visningsskrift (`display`). Brødteksten er alltid Inter.

| Mal | Kjennetegn |
|---|---|
| `editorial` | tekstspalte, høyt bildeutsnitt og tynne linjer |
| `cinematic` | bildet over hele toppen, stor tittel og åpningstider i en frostet brikke |
| `poster` | primærfargen over hele toppen, navnet fyller bredden og et rundt merke |
| `bento` | ruter med tittel, bilde, åpningstider, pris og knapp |
| `magazine` | sentrert navn som i et magasin, kursiv i tittelen og bue-utsnitt |

- `src/components/demo/heroes/` har toppen per mal, `sections/` resten av siden (tjenester eller meny, prosess, katalog, om oss, kontakt, bunn og knappestripe på mobil), og `kit.tsx` de felles delene (lenker, bilder, kontrast, `fitSize`).
- `DemoSite.tsx` er hele siden (bare `/demo/<slug>`). `DemoPreview.tsx` er toppen alene, til byggeren, galleriet og bransjesidene.
- Skjemaene i eksemplene er bare til visning, og hver side er merket «Eksempel».

## Utstillingsvinduet på forsiden

Forsiden viser ekte skjermbilder av fire eksempelsider (`public/shots/`, kartet i `src/content/demo-shots.generated.ts`). Hvilke det er, står i `rows` i `src/components/home/DemoShowcase.tsx`. Endrer du eksemplene, ta bildene på nytt mot et ferdig bygg:

```bash
npm run build && npx next start -p 3200 &
node scripts/demo-shots.mjs
```

`prebuild` sier fra (uten å stoppe bygget) når bildene er eldre enn koden.

## Om oss og tomrom

Om oss (`/om`) forteller hvem Senay er og hvorfor Frontdor finnes. Det bare Senay vet, står som `[fyll inn: …]` i `about` i `src/content/<språk>.ts` og vises som stiplede merker på siden. `scripts/check-blanks.mjs` lister dem ved hvert bygg og **stopper produksjonsbygget på Vercel** til alle er fylt ut. Portrettet legges i `public/` og settes i `brand.portrait` (`src/content/brand.ts`); til da viser siden et mørkeblått felt med logosymbolet.

## Chat-assistent

«Spør oss»-boblen nederst til høyre er en chat-assistent med ferdige svar – ingen AI, ingen API-nøkkel og ingen kostnad. Alt skjer i nettleseren, og ingenting lagres.

- `src/content/chat-knowledge.ts` – emnene: nøkkelord og svar på norsk og engelsk; svensk, dansk og finsk ligger i `chat.<språk>.ts`. Svar om pris, prosess og innhold hentes fra resten av `src/content/`, så de alltid stemmer med sidene. Legg til et emne her for å lære assistenten noe nytt.
- `src/lib/chat-match.ts` – finner emnet som passer best (tåler bøyninger og én skrivefeil). Finner den ingenting, henviser den til kontaktsiden.
- `src/components/ChatWidget.tsx` – chatvinduet.

## Kontaktskjema

Skjemaet åpner den besøkendes e-postprogram med meldingen ferdig skrevet til `brand.email` (mailto), og linjen under knappen sier ærlig at meldingen ikke er sendt før man trykker Send der. Ingenting lagres hos en tredjepart. Senay bestemte 08.12.2026 å beholde dette og ikke ta i bruk Formspree.

Koden kan fortsatt sende til [Formspree](https://formspree.io) hvis `NEXT_PUBLIC_FORMSPREE_ID` settes i Vercel (ID-en er ikke hemmelig). Gjør det bare etter et nytt ja fra Senay, og oppdater personvernsiden først: Formspree blir da databehandler, og meldingene lagres i USA.

## Bransjesider

`/nettside-for/[slug]` (engelsk `/en/website-for/[slug]`, svensk `/sv/hemsida-for/[slug]`, dansk `/da/hjemmeside-til/[slug]`, finsk `/fi/kotisivut/[slug]`) er én side per bransje i `src/content/demos.ts`, laget for å bli funnet på Google. Teksten ligger i `industry` i `src/content/<språk>.ts`, og `{bransje}` byttes ut med bransjenavnet. Hastighetstallene på forsiden ligger i `lighthouse` i `src/content/shared.ts` – mål på nytt før du endrer dem.

## Sikkerhet

Nettsiden er statisk. Den har ingen innlogging, API-ruter eller hemmelige nøkler i produksjon, så det finnes ingenting der å stjele eller logge inn på. Unntaket er engangslenkene til forhåndsvisningene (se under), som bare er aktive på Vercel-forhåndsvisninger. Det som er på plass:

- Sikkerhetshoder for alle sider i `next.config.ts`: Content-Security-Policy (bare innhold fra nettsiden selv), HSTS, `X-Frame-Options`, `nosniff`, Referrer-Policy, Permissions-Policy og Cross-Origin-Opener-Policy. `X-Powered-By` er slått av.
- Alt brukere skriver (chat og skjema) vises som ren tekst. Chatten sender ingenting noe sted; kontaktskjemaet åpner e-postprogrammet og sender ingenting selv. Skjemafeltene har maks lengde, og en skjult felle stopper enkle spamroboter.
- **Videresendinger:** vakten foran forhåndsvisningene sender bare videre til stier på samme nettsted, også etter at stien er løst opp (`/..//` gir «/»). `node scripts/redirect-check.mjs` etter `npm run build` starter selv en server med vakten på og en etterligning av databasen i minnet, og prøver 22 farlige varianter. Den skal vise «Alle ble på samme nettsted».
- `.env*` er utelatt fra git. Sjekk `npm audit --omit=dev` før hver lansering.
- **Personvernsjekk:** `node scripts/privacy-check.mjs` mot et ferdig bygg (`npx next start -p 3200`). En ny nettleserprofil blar gjennom 16 sider og bruker byggeren, chatten og kontaktskjemaet med oppdiktede data. Den skal vise «Alt i orden»: 0 informasjonskapsler, tom localStorage, ingen forespørsler til andre enn egen server, chatten og skjemaet sender ingenting selv, og sessionStorage har bare `frontdor:skisse` etter byggeren. Kjør den når noe nytt lagres i nettleseren eller en ekstern tjeneste legges til, og oppdater personvernsiden samtidig.

Kommer det senere et skjema-API, en innlogging eller en database: legg nøkler i Vercels miljøvariabler (aldri i koden), valider alt på serveren, og legg på rate limiting på endepunktene.

## Engangslenker til forhåndsvisninger

Forhåndsvisningene på Vercel (`VERCEL_ENV=preview`) er lukket bak engangslenker (`src/proxy.ts`). En lenke virker én gang: første gang noen trykker på knappen, får den nettleseren tilgang i 24 timer, og lenken er brukt opp. Chat-apper som henter lenken for å lage forhåndsvisning, bruker den ikke opp, fordi den først brukes når man trykker på knappen. Produksjonen påvirkes ikke.

Til databasen er koblet til, er vakten av, og Vercel Authentication beskytter forhåndsvisningene som før: du ser dem ved å logge inn på Vercel.

Oppsett i Vercel (én gang):

1. **Storage → Create Database → Upstash (Redis)**, gratisnivået holder. Koble databasen til prosjektet, minst for *Preview*. Da får prosjektet `KV_REST_API_URL` og `KV_REST_API_TOKEN`.
2. **Settings → Environment Variables:** legg inn `PREVIEW_ACCESS_SECRET` for *Preview*, merket *Sensitive*. Verdien er 32 tilfeldige byte, laget lokalt med `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`, og skal ikke brukes noe annet sted. **Den er påkrevd:** uten den (eller med under 32 tegn) slipper ingen inn, heller ikke med en gyldig lenke. Nøkkelen lagres bare i Vercel, aldri i koden eller i en `NEXT_PUBLIC_`-variabel.
3. Bygg forhåndsvisningen på nytt (push eller «Redeploy»), så den får miljøvariablene.
4. **Settings → Deployment Protection → Vercel Authentication**: slå av, ellers møter mottakeren Vercels innlogging før engangslenken. Gjør dette først når punkt 1–3 er gjort, ellers står forhåndsvisningene åpne. Eldre forhåndsvisninger som er bygget før dette, blir da åpne for alle som har adressen.

Lage en lenke (lenken slutter å virke etter 24 timer hvis den ikke er brukt):

```bash
KV_REST_API_URL=… KV_REST_API_TOKEN=… node scripts/preview-link.mjs https://<forhåndsvisning>.vercel.app /en 24
```

Verdiene finner du under Storage → databasen → `.env.local`. Vil du trekke tilbake tilgangen for alle, setter du en ny verdi i `PREVIEW_ACCESS_SECRET` og bygger på nytt.

## Før lansering

- [ ] Fyll ut `[fyll inn: …]` på Om oss (alle språk) og legg inn portrettet (`brand.portrait`). `npm run build` lister hva som mangler
- [ ] Bekreft juridisk navn og legg inn org.nr. og adresse (`legalName`, `orgNr`, `address`) i `src/content/brand.ts`. De vises da i bunnen, på kontaktsiden og i JSON-LD
- [ ] Fyll ut og få advokaten til å lese personvernutkastet (`docs/personvern-utkast.md`), og bytt så teksten i `privacy` i `src/content/no.ts` (engelsk i `en.ts`)
- [ ] Fyll ut og få advokaten til å lese vilkårsutkastet (`docs/vilkar-utkast.md`) før første betalende kunde, og lag så vilkårssiden med lenke fra prissiden og bunnen
- [ ] Sett `PREVIEW_ACCESS_SECRET` i Vercel før vakten slås på (se «Engangslenker til forhåndsvisninger»)
- [ ] `npm audit` viser 0, og `node scripts/redirect-check.mjs` og `node scripts/privacy-check.mjs` viser at alt er i orden
- [ ] Gå gjennom det som gjenstår fra revisjonen (`docs/OVERLEVERING.md` del 10)
- [ ] Koble domenet `frontdor.no` i Vercel (se `docs/rebrand-sjekkliste.md`)

## Deploy

Importer repoet i Vercel – ingen ekstra konfigurasjon trengs.
