# UX-revisjon: animasjoner og samspill (desember 2026)

Gjennomgang av Frontdor-siden mot de 19 animasjonsprinsippene. Grunnlaget er grenen `feat/lokal-lansering` (16bf8dc), før noe ble endret.

**Hva som er gått gjennom:**
- `globals.css` og `src/lib/motion`;
- `src/lib/ui.ts`;
- `Header`, `ChatWidget`, `Faq`, `ContactForm` og `PageTransition`;
- komponentene på forsiden og eksempelgalleriet.

Opptak av dagens oppførsel ligger i `docs/screenshots/ux-motion/for-*`.

**Prinsippene (nummereres slik videre):**
1. Overdrivelse
2. Opphav
3. Forskyvning
4. Squash and stretch
5. Strikk
6. Doherty (< 400 ms)
7. Forventning
8. Fitts (min. 44 px)
9. Myk inn/ut
10. Hick
11. Etterslep
12. Buer
13. Von Restorff
14. Timing (klikk, hover og menyer ≤ 300 ms)
15. Avbrytbar bevegelse
16. Sekundær handling
17. Solid tegning
18. Bruksfrekvens
19. Peak-end

**Grensene:**
- klikk, hover, menyer, faner og trekkspill: ≤ 300 ms;
- første lasting (hero) og store flater: ≤ 500 ms;
- ingenting som skjer ofte har forsinkelse;
- ingen sprett;
- ingen evige løkker, utenom demo-scenene.

## 1. Det som allerede følger prinsippene

- **Én kurve, ingen sprett (9, 4):**
  - Kurven er `--motion-ease` / `EASE` = `cubic-bezier(0.32, 0.72, 0, 1)`, i `globals.css` og `src/lib/motion/presets.ts`. Ingen y-verdi er over 1.
  - Ingen kurve i `globals.css`, `demo-motion.css` eller `ui.ts` går forbi målet. Det eneste unntaket er feilristingen (`.shake`), som er tillatt.
- **Felles trykk på knappene (7, 14, 17):**
  - `press` i `src/lib/ui.ts` gir løft ved hover, 97 % ved trykk og 100 ms ved trykk, med `motion-reduce`-vakter.
  - Den brukes av `btnPrimary`, `btnArrow`, `btnSecondary` og `btnArrowLight`.
- **Forskyvning (3):**
  - `Stagger` (80 ms) ordner rader i et rutenett samlet og kort for kort på mobil (`src/components/motion/Stagger.tsx`).
  - Ordene i H1 stiger ett og ett (`RisingWords` i `HomeView.tsx`).
  - Stegene i byggeren lyser opp etter hverandre (`LiveBuilder.tsx`).
- **Opphav (2):**
  - Chatpanelet åpner fra hjørnet der knappen er (`.chat-open`, `transform-origin: 100% 100%`).
  - Parallaksen og bilde-zoomen er forankret i rammen (`DemoShowcase.tsx`).
- **Avbrytbar (15):** mobilmenyen, språkmenyen og knappene er rene CSS-overganger på klasser. Ingen tidtakere låser dem (`Header.tsx`).
- **Siden ser ferdig ut uten animasjon:**
  - Serveren viser alt. Bare innhold under skjermkanten skjules, og bare av JavaScript (`engine.ts`, `[data-motion-pending]`).
  - Toppen bruker opasitet 0.01, ikke 0 (LCP).
- **Lite JavaScript ved oppstart:** `motion/mini` lastes først etter `load` (`engine.ts`), parallaksen med `import()` (`ScrollParallax.tsx`).
- **Redusert bevegelse (17):**
  - Blokken i `globals.css` (440–482) og `demo-motion.css` (127–149) slår av nesten alt.
  - Byggeren hopper rett til siste steg (`LiveBuilder.tsx`).
  - Google-historien, prosesslinjen og ordene som lyser opp viser sluttbildet.
- **Sekundær handling og etterslep (16, 11):**
  - Pilen i `ArrowCircle` dytter 3 px når knappen hovres.
  - Haken tegner seg selv etter at sirkelen har sprettet inn (`.pop` + `.check-draw`), og det samme skjer når e-postadressen kopieres.
- **Buer (12):** det ferdige panelet i byggeren kommer i en bue med litt rotasjon (`build-done`), uten å gå forbi målet.
- **Von Restorff (13):**
  - «0 kr» står stort på navy bunn (`HomeView.tsx`, prisseksjonen).
  - Den aktive menylenken har egen bakgrunn (`Header.tsx`).
- **Doherty (6):**
  - Byggeren svarer med en gang. Steg 0 starter samme bilde som man trykker.
  - Forhåndsvisningen oppdateres mens man skriver (`LiveBuilder.tsx`).
- **Peak-end, delvis (19):** byggeren slutter på én knapp og ingen andre valg (`LiveBuilder.tsx:204–215`).
- **Strikk (5):** ingenting kan dras eller sveipes, utenom vanlig vannrett scrolling i galleriet. Prinsippet gjelder derfor ikke.

## 2. Det som bryter prinsippene

| # | Fil:linje | Hva | Prinsipp |
|---|---|---|---|
| 1 | `globals.css:128–140` | Sideovergangen: ny side har 60 ms forsinkelse, 400 ms og glir 12 px. Den skjer ved hver navigering. | 14, 18 |
| 2 | `globals.css:155–166`, `186–189` | `.hero-in` er 700 ms (forsinkelse 80/160/240), `.word-rise` 900 ms (70 ms per ord). Spilles ved hver sidevisning. | 14, 18 |
| 3 | `Header.tsx:166` | Mobilmenyens overlegg: 500 ms. | 14 |
| 4 | `Header.tsx:176–179` | Menypunktene: 700 ms, forsinkelse 80–350 ms, glir 32 px. Lukker med samme kurve som åpning. | 6, 9, 14, 18 |
| 5 | `Header.tsx:198–199` | Språkknappene i mobilmenyen: 700 ms, forsinkelse 395 ms. | 14, 18 |
| 6 | `Header.tsx:151, 155` | Hamburgerlinjene: 500 ms, ingen `motion-reduce`. | 14, 17 |
| 7 | `Header.tsx:61` | Headeren faller fra z-60 til z-40 straks menyen lukkes, så chatknappen ligger over overlegget mens det tones ut. | 17 |
| 8 | `Header.tsx:109–111` | Språkmenyen tones bare inn. Den vokser ikke fra knappen. Esc med fokus i listen slipper fokus til `body`. | 2 |
| 9 | `Header.tsx:67–84`, `routes.ts:83` | Menyen på PC har seks valg pluss knapp. | 10 |
| 10 | `Header.tsx:76` | Menypillene: 300 ms med standardkurven, ca. 39 px høye (31 px med 80 %-skalering). | 8, 9, 14 |
| 11 | `Header.tsx:136` | Toppknappen har egne klasser: ikke løft, ikke skygge, ingen `motion-reduce`. | 17 |
| 12 | `Faq.tsx:19` | Svaret åpner og lukker uten overgang. | 9, 11 |
| 13 | `Faq.tsx:12` | Ikonet roterer på 500 ms, uten `motion-reduce`. | 14 |
| 14 | `Faq.tsx:8` | Summary-fargen går på 300 ms, men teksten er allerede navy, så hover synes ikke. | 14 |
| 15 | `ContactForm.tsx:206` | «Sendt» skulle bli grønt (`#0c7d4c`), men taper mot `bg-navy` i CSS-rekkefølgen. Grønt er heller ikke en merkevarefarge. | 17 |
| 16 | `ContactForm.tsx:178` | Den røde feilrammen taper mot `border-line` og vises aldri. | 17 |
| 17 | `ContactForm.tsx:163` | Ristingen bytter `key` og tegner feltet på nytt. Det man har skrevet forsvinner. | 15, 17 |
| 18 | `ContactForm.tsx:203–219` | Når meldingen er sendt, står skjemaet der fortsatt, med en liten statuslinje. Høydepunktet kommer ikke frem. | 19 |
| 19 | `LighthouseScores.tsx:17, 28, 30` | Grønne ringer (`#0c7d4c`, `#0a5c38`). | – (merkevare) |
| 20 | `CtaBand.tsx:33–41` | To knapper ved siden av hverandre på alle sider. På /priser lenker den andre til siden selv. | 10, 19 |
| 21 | `global-not-found.tsx:26–33` | To knapper ved siden av hverandre. | 10 |
| 22 | `globals.css:192–202` | Scroll-hintet går evig og har en gradient. Det vises ikke på siden i dag (fjernet i b5e8168). | løkke, merkevare |
| 23 | `demo-motion.css:103–109`; `DemoSite.tsx:167, 326` | `dm-pulse` (den grønne «åpent»-prikken) går evig, også utenfor skjermen. | løkke |
| 24 | `demo-motion.css:85–100`; `DemoSite.tsx:425` | `dm-sheen` går evig, også når den er klippet bort i forhåndsvisningene. | løkke |
| 25 | `GoogleStory.tsx:192` | Markøren pulserer evig, også når den har opasitet 0. | løkke |
| 26 | `globals.css:338–350` | Markøren i byggeren blinker evig så lenge feltet har fokus. | løkke |
| 27 | `ChatWidget.tsx:264` | Skriveprikkene bruker `animate-bounce` (sprett). | 4, 9 |
| 28 | `ChatWidget.tsx:180` | `translate` mangler i transition-listen, så løftet og innglidningen på mobil hopper. Varigheten er 300 ms. | 9, 17 |
| 29 | `ChatWidget.tsx:278, 308` | Forslagene har trykk på 96 %, send-knappen 90 %. Det er ikke det samme trykket som ellers. | 17 |
| 30 | `DemoGallery.tsx:40, 71` | Kategoriene har trykk på 96 % uten `motion-reduce`. 150 ms. | 17 |
| 31 | `globals.css:231–238` | `arrow-nudge` er 420 ms. Med redusert bevegelse kjører den likevel, fordi `.group:hover .arrow-nudge` er mer spesifikk enn overstyringen. | 14, 17 |
| 32 | `Icons.tsx:31` | Sirkelen i `ArrowCircle` skaleres uten `motion-reduce`. | 17 |
| 33 | `globals.css:303` | Uskarpheten i steg 0 i byggeren gjelder også med redusert bevegelse (spesifisitet). | 17 |
| 34 | `HomeView.tsx:100, 145`, `DemoShowcase.tsx:54` | Pil-hover på 500 og 300 ms med standardkurven. | 9, 14 |
| 35 | `DemoShowcase.tsx:45` | Bilde-zoom ved hover: 700 ms. | 14 |
| 36 | `globals.css:279` | `build-frame` retter seg opp på 700 ms. | 14 |
| 37 | `globals.css:329–335` | `url-flash` er 600 ms og skjer ved hvert tastetrykk som endrer adressen. | 14, 18 |
| 38 | `globals.css:319–326` | `build-done` er 600 ms. | 14 |
| 39 | `demo-motion.css:113–125` | `dm-swap` er 550 ms og kommer ved hvert bytte i galleriet. | 14, 18 |
| 40 | `demo-motion.css:15–21` | `dm-rise` er 700 ms (forsinkelse opptil 320 ms). | 14 |
| 41 | `demo-motion.css:59–82` | Ikonene tegnes på 1,1 s, bildeklippet tar 1,1 s, bilde-zoomen 1,4 s. | 14 |
| 42 | `presets.ts:15`, `globals.css:33` | `DURATION.slow` = 600 ms brukes av alle `Reveal` og `Stagger`. | 14 |
| 43 | `CountUp.tsx:30–33` | Tallene teller i 1,6 s. | 14 |
| 44 | `GoogleStory.tsx:266`, `globals.css:208–213` | Stegtekst og prosesslinje: 700/500 ms. | 14 |
| 45 | `globals.css:91–95` | `:focus-visible` står utenfor `@layer`. Pillene får 2 px hjørner, og ringen er hvit på navy-knapper på hvit side, altså usynlig. | 8, 17 |
| 46 | `DemoPageView.tsx:18, 24`; `Footer.tsx:59`; `ChatWidget.tsx:315` | Trykkflater på ca. 20, 24 og 32 px. | 8 |

## 3. Alle animasjoner og overganger

Kolonnene:
- **Hvor ofte** sier hvor ofte en besøkende møter animasjonen.
- **Innenfor?** gjelder grensen for typen: 300 ms for klikk, hover og menyer, 500 ms for hero og store flater.

| Element | Fil | Varighet | Forsinkelse | Hvor ofte | Innenfor? |
|---|---|---|---|---|---|
| Sideovergang ut | `globals.css:125` | 200 ms | 0 | hver navigering | ja |
| Sideovergang inn (+12 px) | `globals.css:128` | 400 ms | 60 ms | hver navigering | nei (forsinkelse, > 300) |
| `.hero-in` (-2/-3/-4) | `globals.css:155` | 700 ms | 0/80/160/240 | hver sidevisning | nei |
| `.word-rise` (H1) | `globals.css:186` | 900 ms | i × 70 ms | hver visning av forsiden | nei |
| Mobilmeny, overlegg | `Header.tsx:166` | 500 ms | 0 | hver åpning | nei |
| Mobilmeny, punkter | `Header.tsx:176` | 700 ms | 80–350 ms | hver åpning | nei |
| Mobilmeny, språk | `Header.tsx:198` | 700 ms | 395 ms | hver åpning | nei |
| Hamburgerlinjer | `Header.tsx:151` | 500 ms | 0 | hver åpning | nei |
| Språkmeny | `Header.tsx:109` | 200 ms (bare opasitet) | 0 | sjelden | ja (men uten opphav) |
| Språkpil | `Header.tsx:101` | 200 ms | 0 | sjelden | ja |
| Menypiller (PC) | `Header.tsx:76` | 300 ms | 0 | ofte (hover) | grense |
| Toppknapp | `Header.tsx:136` | 200 ms | 0 | ofte | ja |
| Knapper (`press`) | `ui.ts:14` | 200 / 100 ms | 0 | ofte | ja |
| `ArrowCircle` | `Icons.tsx:31` | 200 ms | 0 | ofte | ja |
| `arrow-nudge` | `globals.css:235` | 420 ms | 0 | ofte | nei |
| Pil-lenker | `HomeView.tsx:100, 145` | 500 ms | 0 | ofte | nei |
| Pil på eksempelbildene | `DemoShowcase.tsx:54` | 300 ms | 0 | ofte | grense |
| Bilde-zoom (hover) | `DemoShowcase.tsx:45` | 700 ms | 0 | ofte | nei |
| Parallakse | `DemoShowcase.tsx:39` | følger scroll | – | scroll | ja |
| FAQ-svar | `Faq.tsx:19` | 0 (hopper) | 0 | ofte | nei (ingen overgang) |
| FAQ-ikon | `Faq.tsx:12` | 500 ms | 0 | ofte | nei |
| FAQ-summary | `Faq.tsx:8` | 300 ms | 0 | ofte | grense |
| Chatknapp | `ChatWidget.tsx:180` | 300 ms (translate hopper) | 0 | ofte | grense |
| Chatpanel åpner | `globals.css:357` | 380 ms | 0 | sjelden | ja (stor flate) |
| Chatpanel lukker | `ChatWidget.tsx` | 0 | 0 | sjelden | ja |
| Chat, forslag og send | `ChatWidget.tsx:278, 308` | 150 ms | 0 | ofte | ja |
| Chat, skriveprikker | `ChatWidget.tsx:264` | 1 s løkke (sprett) | 0/150/300 | hvert svar | nei (sprett) |
| Kontakt, `.shake` | `globals.css:248` | 300 ms | 0 | ved feil | ja (tillatt unntak) |
| Kontakt, `.pop` | `globals.css:267` | 300 ms | 0 | ved sending | ja |
| Kontakt, `.check-draw` | `globals.css:257` | 450 ms | 120 ms | ved sending | nei |
| Kontakt, felter | `ContactForm.tsx:20` | 300 ms | 0 | ofte | grense |
| Kopier-knapp | `ContactForm.tsx:229` | 150 ms | 0 | sjelden | ja |
| `Reveal` / `Stagger` | `presets.ts:15` | 600 ms | 0–120 ms, 80 ms per steg | hver seksjon | nei |
| `CountUp` | `CountUp.tsx:30` | 1600 ms | 0 | én gang per visning | nei |
| `WordReveal` (utsagnet) | `WordReveal.tsx:51` | 200 ms per ord, følger scroll | 0 | scroll | ja |
| Google-historien | `GoogleStory.tsx:120–180` | følger scroll | – | scroll | ja |
| Google-historien, stegtekst | `GoogleStory.tsx:266` | 700 ms | 0 | scroll | nei |
| Google-historien, markør | `GoogleStory.tsx:192` | 2 s løkke | 0 | alltid (PC) | nei (evig) |
| Prosesslinjen | `globals.css:208–213` | 700 / 500 ms | 0 | scroll | nei |
| Lighthouse-ringer | `LighthouseScores.tsx:41, 44` | 600 ms (`Reveal`) | 0 / 100 ms | én gang | nei |
| Byggeren: rammen retter seg opp | `globals.css:279` | 700 ms | 0 | ved fokus | nei |
| Byggeren: `url-flash` | `globals.css:333` | 600 ms | 0 | ved tastetrykk | nei |
| Byggeren: markør | `globals.css:342` | 1 s løkke | 0 | mens feltet har fokus | nei (evig) |
| Byggeren: steg | `LiveBuilder.tsx:106` | 3 × 420 ms | 420/840/1260 | ved bygging | ja (fortelling, 420 ms per steg) |
| Byggeren: `hero-dim` | `globals.css:287` | 400 ms | 0 | ved bygging | ja |
| Byggeren: stegbrikker (`pop`) | `globals.css:314` | 300 ms | 0 | ved bygging | ja |
| Byggeren: ferdigpanel | `globals.css:324` | 600 ms | 0 | ved bygging | nei |
| Galleri: `dm-swap` | `demo-motion.css:123` | 550 ms | 0 | hvert bytte | nei |
| Galleri: knapper | `DemoGallery.tsx:40, 71` | 150 ms | 0 | ofte | ja |
| Eksempel: `dm-rise` | `demo-motion.css:15` | 700 ms | 0–320 ms | hver visning | nei |
| Eksempel: `dm-kenburns` | `demo-motion.css:33` | 1600 ms | 0 | hver visning | nei |
| Eksempel: ikoner tegnes | `demo-motion.css:59` | 1100 ms | 150 ms | scroll | nei |
| Eksempel: bildeklipp / zoom | `demo-motion.css:69–75` | 1100 / 1400 ms | 80 ms per steg | scroll | nei |
| Eksempel: `dm-pulse` | `demo-motion.css:107` | 2,2 s løkke | 0 | alltid | demo-løkke, går også utenfor skjermen |
| Eksempel: `dm-sheen` | `demo-motion.css:93` | 6 s løkke | 0 | alltid | demo-løkke, går også utenfor skjermen |
| Eksempel: `.scene-*` | `globals.css:396–438` | 1,4–4 s løkker | 0 | vises ikke i dag | demo-løkke |
| Scroll-hint | `globals.css:196` | 2,2 s løkke | 0 | vises ikke i dag | nei (evig + gradient) |
| `.demo-swap` | `globals.css:386` | 450 ms | 0 | brukes ikke | – |
| `scroll-behavior: smooth` | `globals.css:44` | nettleseren | – | ankerlenker | ja |

## 4. Anbefalte endringer
Dette er gjort i samme gren; se PR-teksten `docs/pr-tekster/ux-motion.md`.

1. **Sideovergang:** ren fade, 150 ms ut og 220 ms inn, uten forskyvning og forsinkelse.
2. **Hero:**
   - spilles bare ved første sidevisning i økta (`sessionStorage`), ellers står alt ferdig;
   - 400 ms, 60 ms forskyvning.
3. **Mobilmeny:**
   - overlegg 200 ms;
   - punkter 250 ms med 25 ms mellom, alt ferdig innen 300 ms, 12 px glidning;
   - lukker på 150 ms samtidig med `easeIn`;
   - hamburger 250 ms;
   - z-60 holdes til den er lukket;
   - `motion-reduce` på alt.
4. **Språkmeny:**
   - vokser fra knappen (`origin-top-right`, 0.97 → 1), 160 ms;
   - Esc gir fokus tilbake til knappen.
5. **FAQ:**
   - svaret åpner og lukker med høydeovergang på 250 ms, og kan avbrytes;
   - ikonet roterer på 250 ms i takt;
   - samme `<details>`-markup som før.
6. **Scroll-hint:** maks to avspillinger, ensfarget navy-linje.
7. **Hick:**
   - menyen blir Eksempler · Tjenester · Priser · Om oss + «Få et gratis utkast»;
   - «Hvorfor nettside» og «Prosess» står som seksjoner på forsiden;
   - sidene beholdes, og bunnen lenker fortsatt til dem.
8. **Like knapper:**
   - `press` og `btnCompact` fra `ui.ts` overalt;
   - `translate` rettes i chatknappen;
   - `motion-reduce` på `ArrowCircle`;
   - pil-hover 200 ms.
9. **Løkker:**
   - demo-løkkene pauses utenfor skjermen;
   - markørene blinker et begrenset antall ganger;
   - skriveprikkene pulserer rolig i stedet for å sprette.
10. **Peak-end:**
    - takk-panel med navy hake, fornavnet og tre neste steg; fokus til overskriften, og panelet vokser fra knappen;
    - grønt bort;
    - byggeren slutter på «Få dette som gratis utkast»;
    - én CTA i siste seksjon.
11. **Varigheter innenfor grensene:**
    - `DURATION.slow` 500 ms;
    - `build-frame`, `build-done`, `dm-rise`, ikoner og bildeklipp 500 ms;
    - `dm-swap` og `url-flash` 300 ms;
    - prosesslinje og stegtekst 400 ms;
    - `CountUp` 500 ms;
    - redusert bevegelse rettes der spesifisiteten tapte.
12. **Fitts og fokus:**
    - 44 px trykkflate på lenkene som var for små;
    - fokusringen i `@layer base`, navy, og hvit på mørk bunn.
