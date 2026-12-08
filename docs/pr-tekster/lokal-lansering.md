Gjør siden klar for lansering i Norge: bare norsk og engelsk synlig, «Nettsider for bedrifter i hele Norge», ingen andre valutaer, tydelig merkede eksempler og like priser overalt. Bygger på `feat/frontdor-norden` (PR #9). Ikke merge før eieren sier ja.

## 1. Bare norsk og engelsk
Svensk, dansk og finsk er bygget, men skjult til det finnes kunder der og en morsmålsleser har lest teksten. Ingen kode er slettet.
- `publicLangs = ["no", "en"]` og `isPublicLang()` i `src/lib/routes.ts`. `langs` er uendret, så `/sv`, `/da` og `/fi` fortsatt virker for den som har adressen.
- **Noindex** på alle sider på skjulte språk, også i produksjon (`RootShell`, og `LocalRoute` for undersidene). `robots.txt` stenger dem ikke, ellers ser Google aldri noindex.
- **Sidekart og hreflang:** bare nb-NO, en og x-default.
- **Språkvelgeren** (menyen, mobilmenyen og nederst på siden) viser bare Norsk og English (`switcherLangs`). 404-siden lenker ikke lenger til Svenska, Dansk og Suomi.
- **Chatten** gjenkjenner bare norsk og engelsk på de offentlige sidene, så et svensk spørsmål på en norsk side får norsk svar.

## 2. Hele Norge
- `src/content/brand.ts`: `location` «Hele Norge», `area` («i hele Norge» / «across Norway») og `areasServed` (JSON-LD).
- **Tittel og beskrivelse:** «Frontdor – nettsider for bedrifter i hele Norge» / «websites for businesses across Norway». Om oss sier det samme.
- **H1 på forsiden** er «Nettsider for bedrifter» / «Websites for businesses». «Kundene googler deg. Hva finner de?» står som en mindre linje under.
- **JSON-LD:** `ProfessionalService` (en undertype av LocalBusiness) med `areaServed` Norway. Ingen adresse eller telefon før de er bestemt.
- «Hele Norden», «fem språk» og svensk, dansk og finsk er borte fra all synlig norsk og engelsk tekst, også fra chatsvaret om språk.

## 3. Ingen andre valutaer
- Ingen Swish, MobilePay, SEK, DKK, EUR eller € på norske og engelske sider (sjekket på alle 139, også eksempelsidene). Vipps står igjen.
- `swish` og `mobilepay` er fjernet fra nøkkelordene i chatten.

## 4. Eksemplene er tydelig merket
- **Merket «Eksempel» / «Example»** i nettleserlinja over hver forhåndsvisning: byggeren på forsiden, galleriet og bransjesidene (ny `PreviewBar`). Bransjesidene hadde ingen linje før.
- **Google-historien** på forsiden viser merknaden om oppdiktede bedrifter også på mobil (var skjult under 1024 px).
- **Chatten** sier «Bedriftene er oppdiktet. Ingen av dem er kunder.» når noen spør om eksempler.
- Ingen tekst kaller eksemplene kunder, referanser eller portefølje.

## 5. Like priser overalt
**4 599 kr når siden går live + 799 kr/mnd, ingen binding** (engelsk «NOK 4,599 when it goes live + NOK 799/mo, no lock-in»).
- «ved lansering» / «at launch» på bransjesidene er byttet til «når den går live».
- «799 kr i måneden» er byttet til «799 kr/mnd» overalt, også i chatten.
- «Under 27 kr om dagen» er fjernet. Det var et tredje tall, og det stemmer ikke i februar.
- JSON-LD-tilbudet er 4599 NOK + 799 NOK per måned.

## 6. Annet
- **Eksempelsidene:** lange priser («from NOK 1,490/month») brytes nå over to linjer. Før ga de 21 px sideveis scrolling på 320 px (`/en/demo/regnskap`).
- **Chat-assistenten** bruker ingen AI og ingen API. Svarene kommer fra kunnskapsbasen i nettleseren. Den koster 0 kr, så den trenger ingen grense per IP eller kostnadstak. Kobles AI på senere, krever `CLAUDE.md` et ja fra eieren, rate limiting per IP og et kostnadstak per døgn.
- **Dokumentasjon:** `CLAUDE.md` (Område, Språk, Prisene, eksempler og chat-regelen), `docs/OVERLEVERING.md`, `README.md` og `docs/rebrand-sjekkliste.md`.

## Testet
- `npx tsc --noEmit`, `npm run lint` og `VERCEL_ENV=production npm run build`: OK. `npm audit --omit=dev`: 0.
- **Noindex:** index på `/`, `/en`, `/priser` og `/en/pricing`. Noindex på `/sv`, `/da`, `/fi`, `/sv/priser`, `/fi/hinnat`, `/da/demo/frisor` og `/sv/hemsida-for/frisor`.
- **Sidekartet** har bare norske og engelske adresser, og 0 hreflang til sv, da og fi.
- **Priskontroll** (139 norske og engelske sider og alle chatsvar): bare 0, 4 599 og 799 kr. Eneste treff er «Bindingstid og lange kontrakter», som beskriver et vanlig byrå.
- **axe og sideveis scrolling** (47 sider × 5 bredder, 320–1440 px): 0 funn.
- **Språktesten:**
  - 0 funn på norsk og engelsk;
  - 49 like linjer på skjulte svenske og danske eksempelsider, der norsk og dansk faktisk er like («Velkommen til …», «Eksempel: Frisør»).
- `scripts/motion-check.mjs`: alle sjekker bestått.
- **Lighthouse mobil** (median av tre, produksjonsbygg med `VERCEL_ENV=production`):

  | Side | Hastighet | Tilgjengelighet | Beste praksis | SEO |
  |---|---|---|---|---|
  | `/` | 93 (91, 93, 93) | 100 | 100 | 100 |
  | `/en` | 93 (94, 92, 93) | 100 | 100 | 100 |
  | `/priser` | 96 (96, 96, 99) | 100 | 100 | 100 |
  | `/demo/frisor` | 93 (93, 93, 93) | 100 | 100 | 69 (noindex med vilje) |

  Tallet siden viser om seg selv er oppdatert til 93 (målt 04.12.2026).

## Venter på eieren
Formspree-ID, domenet frontdor.no, org.nr., og adresse og telefon til JSON-LD.
