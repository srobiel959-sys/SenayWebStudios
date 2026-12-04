Byrået heter nå **Frontdor** (uten ø), leverer i **hele Norden**, og nettsiden finnes på **fem språk**: norsk, engelsk, svensk, dansk og finsk. Forsiden er kortere, og navnet er tydeligere.

> Kanonisk adresse, sidekart og delingsbilder følger produksjonsdomenet i Vercel (`NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL`): senaywebstudios.vercel.app nå, frontdor.no når domenet er koblet. Sjekklisten utenfor koden: `docs/rebrand-sjekkliste.md`.

Grenen bygger på `chore/overlevering` → `rebrand/frontdor` → `feat/security` → `feat/motion`. Den kan erstatte de PR-ene. De gamle PR-tekstene (`rebrand-frontdor.md`, `overlevering.md`) beskriver grenene slik de var med navnet «Frontdør».

## Navn og område
- `src/content/brand.ts`:
  - navnet er «Frontdor»;
  - taglinen og slagordet per språk;
  - «Hele Norden» og landene NO, SE, DK og FI (JSON-LD: `Country`).
- Askøy og Bergen er borte overalt. Teksten sier «i hele Norden» / «across the Nordics».
- **Logoen** er Senays offisielle FRONTDOR-logo (se Merkevare under).

## Fem språk
- **Adresser:** `/sv`, `/da` og `/fi` med lokale adresser, for eksempel `/sv/priser`, `/da/ydelser`, `/fi/hinnat`, `/sv/hemsida-for/frisor` og `/fi/kotisivut/kafe`. Alt står i `src/lib/routes.ts`.
- **Ruter:** én felles rute per språk (`src/views/LocalRoute.tsx`). 404 vises på riktig språk. Samisk senere trenger bare én ny rute-gruppe og tekstfiler.
- **Tekst:**
  - `sv.ts`, `da.ts` og `fi.ts` for alle sider;
  - `demos.<språk>.ts`: 30 oppdiktede eksempelbedrifter med lokale navn, priser og åpningstider (Swish, MobilePay osv.);
  - `chat.<språk>.ts`: chat-assistenten svarer på alle fem språk og kjenner igjen språket i spørsmålet.
- **Søk og deling:** hreflang for alle språk, sidekart med alle språkversjoner, og delingsbilde per språk.
- **Språkvelger:**
  - en liste med fem språk i menyen;
  - knapper i mobilmenyen;
  - lenker nederst på hver side (virker uten JavaScript);
  - alle går til samme side på det valgte språket.
- **Priser:** `priceTable` og `money()` i `src/content/shared.ts` gir riktig tallformat per språk («4 599 kr», «NOK 4,599», «4.599 NOK»). Prisboksene, nedtellingen og JSON-LD følger med.

## Design
- **Kortere forside:**
  - Google-historien tar mindre scrolling (400vh → 260vh);
  - mindre luft mellom seksjonene;
  - kompakte Lighthouse-ringer på mobil;
  - tettere prosesslinje.
- **Tydeligere navn:** avslutningen på forsiden starter med logoen i hvitt og slagordet, som en signatur.
- **Hastighetstallene** er målt på nytt (se Testet).

## Merkevare
- **Farger:** Deep Navy #071831, Pure White #FFFFFF og Silver Grey #A6A9B0 over hele siden. Den blå aksenten er borte. Sølv brukes bare på navy og som pynt, fordi kontrasten mot hvitt er 2,3:1.
- **Logoen:** den geometriske døra og FRONTDOR i Manrope Medium (500). Symbolet er målt i Senays merkevareark. `scripts/brand/make-identity.py` lager fem varianter, kompakt logo, favicon, app-ikon, delingsbilder og bilder til sosiale medier (`brand-kit/identitet/`).
- **På nettsiden:**
  - `<Logo variant="compact|full|symbol">`;
  - den kompakte logoen i menyen og avslutningen;
  - hele logoen med taglinen på språket i bunnen, på Om oss og på 404-sidene.
- **Skrift:** Manrope SemiBold til overskrifter og Inter til tekst. Bodoni Moda brukes bare i eksempelbedriftene med serif-overskrifter, og lastes ikke på forhånd.
- **Bunnen:** logoen står på egen rad over tre kolonner.
- **Merkevaremanual:** https://claude.ai/artifact/WjH4VQUxvbtSeFCE9a3don

## TODO (ukjent, ikke gjettet)
- **Priser i SEK, DKK og EUR:** sv, da og fi viser foreløpig den norske prisen, merket «NOK».
- **Slagord på engelsk, svensk, dansk og finsk:** forslagene står i `brand.ts` og vises ikke før de er godkjent.
- **Tagline og standardtittel** på de andre språkene er forslag.
- **Svensk, dansk og finsk** skal leses av en med språket som morsmål før lansering.
- **Juridisk navn** («Frontdor Robiel») og org.nr. kommer når ENK er registrert.

## Testet
- `npx tsc --noEmit`, `npm run lint` og `npm run build`: ingen feil. Alle sidene på alle fem språk bygges statisk.
- `scripts/motion-check.mjs` (nå med sv-, da- og fi-sider) på mobil og PC: alt bestått.
- **Språktest:** 350 sider (70 per språk), med sidekartet, eksempelsidene og 404.
  - Ingen uoversatt tekst. Treffene er setninger som er riktige på begge språk, for eksempel «Send en henvendelse →» på dansk.
  - Riktig `<html lang>` på alle sidene.
  - Ingen «Frontdør», Askøy eller Bergen.
  - Ett `og:image` og seks hreflang-lenker per side.
  - Chat-assistenten svarer på sidens språk.
- **axe** (390 og 1440 px, 36 sider på alle språk): 0 feil. Om oss-siden hadde to områder med samme navn; rettet på alle språk.
- **Sideveis scrolling** ved 320, 360, 390, 430 og 1440 px: ingen. Språkvelgeren ligger i mobilmenyen under 640 px, så menylinjen får plass.
- **Forsiden er kortere:** 10 619 → 8 927 px på PC (−16 %), og 7 549 → 7 024 px på mobil (−7 %).
- **Lighthouse mobil** (median av tre, produksjonsbygg, etter den nye merkevaren):

  | Side | Hastighet | Tilgjengelighet | Beste praksis | SEO |
  |---|---|---|---|---|
  | `/` | 92 | 100 | 100 | 100 |
  | `/en` | 92 | 100 | 100 | 100 |
  | `/sv` | 93 | 100 | 100 | 100 |
  | `/priser` | 96 | 100 | 100 | 100 |
  | `/demo/frisor` | 93 | 100 | 100 | 69 |

  SEO er lav på `/demo/frisor` fordi eksempelsidene med vilje har noindex. Tallene på forsiden er oppdatert (`lighthouse` i `shared.ts`, målt 02.12.2026).
- `npm audit --omit=dev`: 0.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_018beBiszZwVt5dJnbueonAy
