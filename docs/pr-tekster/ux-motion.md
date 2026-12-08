UX- og animasjonsfinpuss: siden skal føles rolig, rask og presis. Alle animasjoner er gått gjennom mot 19 prinsipper (`docs/ux-revisjon.md`) og holdt innenfor faste grenser:
- klikk, hover, menyer og trekkspill: ≤ 300 ms;
- hero og store flater: ≤ 500 ms;
- ingen forsinkelse på det som brukes ofte;
- ingen sprett;
- ingen evige løkker utenom demo-scenene.

Ingen redesign. Farger, fonter og logo er uendret, og tekst er bare endret der oppgaven sa det. Bygger på `feat/lokal-lansering` (PR #10). Ikke merge før eieren sier ja.

## Revisjonen
`docs/ux-revisjon.md` har:
- det som allerede fulgte prinsippene;
- 46 brudd med fil og linje;
- en tabell over alle animasjoner;
- anbefalingene.

**Det viktigste den fant:**
- **For langsomt:** mobilmenyen brukte opptil 1 s, heroen spilte på hver sidevisning, og FAQ-svaret hoppet uten overgang.
- **Usynlige tilstander:** den røde feilrammen og det grønne «Sendt» ble aldri vist, fordi de tapte i CSS-rekkefølgen. Ristingen tømte kontaktfeltet.
- **Redusert bevegelse lakk:** pilnudgen og byggerens uskarphet kjørte fortsatt.
- **Evige løkker og sprett:** løkkene gikk også utenfor skjermen, og chattens skriveprikker spratt.
- **Små trykkflater:** fire var under 44 px, og fokusringen var usynlig på navy-knapper.

## Endringene (én commit per punkt)
1. **Sideovergang:** ren fade, 150 ms ut og 220 ms inn, uten forsinkelse og uten forskyvning.
2. **Hero bare første gang i økta:**
   - Et lite fast skript i `<head>` (`RootShell`) setter `html[data-intro="done"]` via `sessionStorage`.
   - Animasjonen er 400 ms, med 60 ms mellom leddene.
   - Skriptet inneholder ingen data fra besøkende. CSP-en tillot allerede inline-skript, og `CLAUDE.md` lister det som eneste andre `dangerouslySetInnerHTML`.
3. **Mobilmenyen:**
   - Åpning: overlegget 200 ms, punktene 250 ms med 25 ms mellom, alt ferdig innen 300 ms.
   - Lukking: 150 ms, alt samtidig, med `easeIn`.
   - Hamburgeren bruker 250 ms.
   - Bare CSS-overganger, så den kan avbrytes midt i.
   - Headeren holder seg over chatknappen mens menyen lukkes.
4. **Språkmenyen:** vokser fra øverste høyre hjørne (opasitet og `scale` 0.97 → 1, 160 ms). Esc gir fokus tilbake til knappen. Den viser bare Norsk og English.
5. **FAQ:**
   - Svaret åpner og lukker med en høydeovergang (250 ms, `::details-content`), og ikonet roterer på 250 ms.
   - `<details>` er beholdt, så tastatur og skjermleser er som før.
6. **Scroll-hintet:** to avspillinger og en ensfarget navy-strek. Hintet vises ikke på siden i dag; bare CSS-en er rettet.
7. **Hick:**
   - Menyen har fire punkter, «Eksempler · Tjenester · Priser · Om oss», pluss «Få et gratis utkast».
   - Hvorfor og Prosess er nå seksjoner på forsiden (`#hvorfor` med de fire grunnene, `#prosess`). Sidene finnes fortsatt og lenkes fra bunnen.
   - Mobilmenyen har samme rekkefølge, pluss Kontakt.
8. **Like knapper:** `press`, `pressFlat`, `pressStates` og `btnCompact` i `ui.ts` gir alle knapper samme løft og samme 97 % ved trykk (toppknappen, chatten, galleriet, kopier-knappen, språkknappene). Pilene bruker 200 ms.
9. **Løkker:**
   - Pulsen, lysstripen og illustrasjonene i eksemplene står på pause utenfor skjermen.
   - Markørene i byggeren og Google-historien blinker et fast antall ganger.
   - Chattens skriveprikker pulserer rolig i stedet for å sprette.
10. **Peak-end:**
    - **Takk-panelet:** når Formspree har tatt imot meldingen, byttes skjemaet med et panel som vokser fra knappen (300 ms). Det har en navy hake som tegner seg, «Takk, {fornavn}!» og tre steg:
      - «Senay tar kontakt innen 1 virkedag»;
      - «Gratis utkast innen 3 virkedager»;
      - «Du bestemmer selv om siden skal gå live».

      Fokus flyttes til overskriften.
    - **Uten Formspree-ID** åpnes e-postprogrammet som før. Linjen sier nå ærlig at meldingen ikke er sendt før man trykker Send der.
    - **Skjemaet ellers:** den røde feilrammen vises, og ristingen beholder det som er skrevet.
    - **Grønt (#0c7d4c) er borte.** Suksess er navy, også i Lighthouse-ringene.
    - **Byggeren** ender i én knapp: «Få dette som gratis utkast» (på alle fem språk). På lave skjermer scrolles knappen så vidt inn, men bare hvis rammen fortsatt er i bildet.
    - **Én CTA** i siste seksjon før bunnen (`CtaBand`) og på den globale 404-siden.
11. **Varigheter og redusert bevegelse:**
    - `DURATION.slow` og `--motion-slow` er 500 ms.
    - Alt stort er kortet ned til ≤ 500 ms, og fanebytte i galleriet til 300 ms.
    - Overstyringene for redusert bevegelse vinner nå på spesifisitet.
12. **Fitts og fokus:**
    - Disse trykkflatene er minst 44 px: lenkene i eksempelbanneret, e-posten nederst, kontaktlenken i chatten og menypillene på PC.
    - Fokusringen er 2 px navy, og hvit på navy bunn.

## Også i denne PR-en
- **E-postadressen** er nå `post.frontdor@gmail.com` overalt (`brand.email`): bunnen, kontakt- og personvernsiden, chatten, JSON-LD og kontaktskjemaet uten Formspree-ID. `post@frontdor.no` finnes ikke ennå, så e-post dit forsvant. Byttes tilbake når e-post på domenet virker.

## Varigheter: før og etter
| Element | Før | Etter |
|---|---|---|
| Sideovergang ut / inn | 200 ms / 400 ms + 60 ms forsinkelse, +12 px | 150 ms / 220 ms, bare opasitet |
| Hero (`.hero-in`) | 700 ms, 80 ms mellom, hver sidevisning | 400 ms, 60 ms mellom, bare første gang i økta |
| H1-ordene (`.word-rise`) | 900 ms, 70 ms mellom | 400 ms, 60 ms mellom |
| Mobilmeny, overlegg | 500 ms | 200 ms inn, 150 ms ut |
| Mobilmeny, punkter | 700 ms, 80–395 ms forsinkelse | 250 ms, 25 ms mellom, ferdig innen 300 ms; 150 ms ut |
| Hamburgerlinjer | 500 ms | 250 ms |
| Språkmeny | 200 ms, bare opasitet | 160 ms, fra hjørnet (scale 0.97 → 1) |
| Menypiller (PC) | 300 ms | 200 ms |
| FAQ-svar | hopper (0 ms) | 250 ms høydeovergang |
| FAQ-ikon / summary | 500 ms / 300 ms | 250 ms / 200 ms |
| `arrow-nudge` / pil-lenker | 420 ms / 500 ms | 200 ms / 200 ms |
| Bildezoom ved hover | 700 ms | 500 ms |
| Chatknapp | 300 ms (translate hoppet) | 200 ms |
| Chat, skriveprikker | 1 s sprett, evig | 900 ms rolig puls, bare mens den skriver |
| Kontakt, felter | 300 ms | 200 ms |
| Kontakt, hake | 450 ms + 120 ms | 300 ms + 120 ms |
| Takk-panel | – | 300 ms |
| `Reveal` / `Stagger` | 600 ms | 500 ms |
| `CountUp` | 1600 ms | 500 ms |
| Google-historien, stegtekst | 700 ms | 400 ms |
| Google-historien, markør | evig | 3 blink |
| Prosesslinjen | 700 / 500 ms | 400 ms |
| Byggeren: ramme / ferdigpanel | 700 ms / 600 ms | 500 ms / 500 ms |
| Byggeren: `url-flash` | 600 ms | 300 ms |
| Byggeren: markør | evig | 5 blink |
| Galleri: fanebytte (`dm-swap`) | 550 ms | 300 ms |
| Eksempel: `dm-rise` | 700 ms, 0–320 ms forsinkelse | 500 ms, 60 ms mellom |
| Eksempel: ikoner og bildeklipp | 1100 / 1400 ms | 500 ms |
| Eksempel: puls og lysstripe | evig, også utenfor skjermen | pause utenfor skjermen |

**Bevisste unntak:**
- **Ken Burns i eksempelbildene (1,6 s):** stemning i de oppdiktede sidene, ikke noe man venter på.
- **Byggeforløpet (3 × 420 ms):** en fortelling i tre steg, ikke én overgang.
- **Chatvinduet (380 ms):** stor flate, under 500.

## Test (produksjonsbygg med `VERCEL_ENV=production`)
- `npx tsc --noEmit`, `npm run lint` og `npm run build`: ingen feil eller advarsler.
- `npm audit --omit=dev`: 0.
- `scripts/motion-check.mjs`: alt bestått. Det dekker uten JS, redusert bevegelse, alt synlig etter scrolling, parallakse og sideoverganger.
- **axe:** 47 sider × 5 bredder, 0 funn. Ingen vannrett scroll fra 320 til 1440 px.
- **Varighetene målt i nettleseren** med `getComputedStyle`, med og uten redusert bevegelse: hero, mobilmeny, hamburger, språkmeny, FAQ (også raske klikk og Enter), takk-panel og sideovergang. Med redusert bevegelse står alt stille.
- **Takk-panelet** er testet med simulert svar fra Formspree. Uten ID er e-postveien med den ærlige linjen testet.
- **Lighthouse mobil**, median av tre:

  | Side | Hastighet | Tilgjengelighet | Beste praksis | SEO |
  |---|---|---|---|---|
  | `/` | 92 (92, 92, 92) | 100 | 100 | 100 |
  | `/en` | 92 (92, 92, 92) | 100 | 100 | 100 |
  | `/priser` | 96 (96, 96, 96) | 100 | 100 | 100 |
  | `/demo/frisor` | 93 (93, 92, 93) | 100 | 100 | 69 (noindex med vilje) |

  Tallet siden viser om seg selv er oppdatert til 92.
- **Opptak før og etter** (video og bildestriper) ligger i `docs/screenshots/ux-motion/`: mobilmenyen (også raske klikk), FAQ, sideovergangen, språkmenyen og takk-panelet.

## Usikkert
- **FAQ-overgangen** krever `::details-content` (Chromium). Andre nettlesere åpner og lukker straks, som før.
- **Utenfor merkevarefargene:** Google-historien har fortsatt en blå markering (#3b82f6) og en mørk gradient på telefonrammen, og eksempelsidene har en grønn «åpent»-prikk. Ikke endret, siden oppgaven gjaldt bevegelse.
- **Forsiden** spiller hver del av heroen på 400 ms, men med 60 ms mellom leddene står siste ledd ferdig etter 580 ms.
- **Nye tekster på svensk, dansk og finsk** (takk-panelet og byggerknappen) må leses av en morsmålsleser før språkene vises.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_018beBiszZwVt5dJnbueonAy
