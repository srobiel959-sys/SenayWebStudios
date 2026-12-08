# CLAUDE.md – Frontdor

> **Dette repoet tilhører Frontdor (Senays eget byrå, 100 % hans). Det flyttes til en egen GitHub-konto. Ikke bland inn Receptria-kode, -kontoer eller -nøkler.**
>
> Ny økt? Les `docs/OVERLEVERING.md` først: status, åpne oppgaver og hvordan du fortsetter.

Les denne filen først i hver økt. Next.js-reglene (les dokumentasjonen i `node_modules/next/dist/docs/` før du skriver kode) står i @AGENTS.md. Oppbygningen av prosjektet står i README.md.

## Låste regler

- **Aldri push til `main`.** Jobb på en egen gren. Lag pull request bare når eieren ber om det, og merge aldri uten et klart ja.
- **Spør først** før alt som koster penger, krever en konto eller API-nøkkel, eller publiserer noe (gå live, sende lenker ut, endringer i produksjon på Vercel).
- Siden går ikke live før eieren sier fra («not going live before I'm 100% locked in»).
- **Navnet er Frontdor, uten ø (Senays valg 01.12.2026). Skal ikke byttes uten at Senay sier det eksplisitt.**
- Logoen er Frontdor-logoen i `public/brand/` og `brand-kit/`. Følg reglene i `brand-kit/README.md`, og lag den på nytt med skriptene i stedet for å redigere SVG-ene for hånd.
- Ingen oppdiktede anmeldelser, tall eller kundelogoer.
- **De 30 eksempelbedriftene er oppdiktet og skal alltid være merket som eksempler**, aldri framstilt som kunder, referanser eller portefølje. Forhåndsvisningene har merket «Eksempel» i nettleserlinja (`PreviewBar`), eksempelsidene har et banner, og galleriet, Google-historien og chatten sier at bedriftene er oppdiktet.
- Chatten heter «assistent», ikke AI.
- Aldri modell-ID i commits, PR-er eller kode.
- Eierens e-postadresse er privat.

## Sikkerhet

- **Aldri API-nøkler eller hemmeligheter i `NEXT_PUBLIC_`-variabler eller i koden.** Alt med `NEXT_PUBLIC_` bakes inn i JavaScript som hvem som helst kan lese. Hemmeligheter hører hjemme i miljøvariabler uten prefiks, og leses bare på serveren. (`NEXT_PUBLIC_FORMSPREE_ID` er offentlig med vilje: et skjema-ID, ikke en nøkkel.)
- **Chat-assistenten bruker ingen AI og ingen API.** Svarene kommer fra kunnskapsbasen (`src/content/chat-knowledge.ts`), matchet i nettleseren (`src/lib/chat-match.ts`). Den koster 0 kr og sender ingenting ut.
- **Kobles chat-assistenten noen gang til AI, kreves et ja fra Senay først**, og det skal bare skje via en serverrute (route handler), aldri direkte fra nettleseren. Ruten skal ha rate limiting per IP, et tak på API-kostnaden per døgn (ruten slår seg av når taket er nådd) og grenser for lengden på meldingene og samtalen. Nøkkelen ligger bare på serveren.
- **Tekst fra besøkende vises alltid som ren tekst, aldri som HTML.** Bruk vanlig `{tekst}` i JSX. Aldri `dangerouslySetInnerHTML`, `innerHTML` eller markdown-til-HTML på noe en besøkende har skrevet. (`dangerouslySetInnerHTML` finnes bare to steder: `JsonLd.tsx`, med våre egne data og `<` escapet, og inntoningsskriptet i `RootShell.tsx`, som er en fast tekst uten data fra besøkende.)
- **Kjør `npm audit --omit=dev` før hver lansering.** Den skal vise 0. Funn i utviklerverktøyene (eslint o.l.) havner ikke på nettsiden; fiks dem med `npm audit fix`, aldri `--force` uten å spørre.
- Videresendinger (`redirect`) bygges aldri direkte fra en adresse brukeren har sendt inn. Se `safePath` og `sameOriginUrl` i `src/proxy.ts`: samme origin, ingen `\` og ingen kontrolltegn.
- Sikkerhetshodene (CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) står i `next.config.ts`. Legger du til en ekstern tjeneste, må den inn i CSP-en, og bare den.

## Merkevare

- **Én kilde:** `src/content/brand.ts` har navn («Frontdor»), juridisk navn, org.nr., domene (frontdor.no), e-post, tagline og slagord per språk og området (`location`, `area` i tekst, `areasServed` i JSON-LD). Ingen hardkoding: tekst bruker `${brand.name}` (eieform «Frontdors», finsk genitiv «Frontdorin»), kode bruker `site`/`brand`.
- **E-post (bestemt 04.12.2026):** den offentlige bedriftsadressen er `post.frontdor@gmail.com` (`brand.email`). Den vises i bunnen, på kontakt- og personvernsiden, i chatten og i JSON-LD, og kontaktskjemaet bruker den uten Formspree-ID. Byttes til `post@frontdor.no` når e-post på domenet er satt opp. «Eierens e-postadresse er privat» gjelder eierens private adresse, ikke denne.
- **Område (bestemt 04.12.2026):** vi leverer i hele Norge. Budskapet er «Nettsider for bedrifter i hele Norge» («across Norway»). Det står i sidetittel, beskrivelse, Om oss og LocalBusiness-JSON-LD (`ProfessionalService`, `areaServed`: Norway). H1 på forsiden er bare «Nettsider for bedrifter». Skriv aldri «hele Norden» eller «across the Nordics» på de offentlige sidene, og ingen andre valutaer eller betalingsløsninger enn Vipps (ikke Swish, MobilePay, SEK, DKK, EUR).
- **Ukjent er TODO, aldri gjettet:**
  - juridisk navn og org.nr. venter på ENK-registreringen;
  - taglinen og standardtittelen på engelsk, svensk, dansk og finsk er forslag;
  - slagordet finnes bare på norsk; forslagene for de andre språkene står i `brand.ts` og vises ikke før Senay godkjenner dem;
  - adresse og telefon i JSON-LD (venter på at Senay bestemmer dem);
  - prisene i SEK, DKK og EUR, når svensk, dansk og finsk skal vises (se Språk under);
  - Senays historie, base, bakgrunn og oppstartsår på Om oss, og portrettet (se «Om oss og tomrom» under).
- **Domenet er ikke koblet ennå.** `site.url` (`metadataBase`, kanonisk adresse, sidekart, delingsbilder) følger produksjonsdomenet Vercel oppgir (`NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL`): senaywebstudios.vercel.app nå, frontdor.no når domenet er koblet i Vercel. Lokalt brukes `brand.url`. Sjekklisten utenfor koden: `docs/rebrand-sjekkliste.md`.
- **Den offisielle logoen (desember 2026)** er Senays: den geometriske døra med FRONTDOR i Manrope Medium (500) og taglinen i Manrope SemiBold (600). Vektorer og PNG i `brand-kit/identitet/`, laget av `scripts/brand/make-identity.py` (symbolet er målt i Senays merkevareark; Manrope ligger i `scripts/brand/fonts/`). Merkevaremanualen med alle bruksområder: https://claude.ai/artifact/WjH4VQUxvbtSeFCE9a3don. Nettsiden bruker den (byttet 02.12.2026).
- **Logoen på nettsiden:**
  - `<Logo variant="compact|full|symbol" tone="dark|light" lang />` i `src/components/Logo.tsx`.
  - `compact` (symbol + FRONTDOR) står i menyen og avslutningen.
  - `full` har taglinen på språket (`lang`) og står i bunnen, på Om oss og på 404-sidene. Under 240 px bredde blir taglinen uleselig, så bruk `compact` på små flater.
  - Målene kommer fra `src/components/logo-sizes.generated.ts`.
  - Kildene er `scripts/brand/make-identity.py` (SVG-ene i `public/brand/` og `brand-kit/identitet/`, målene, taglinen per språk i `TAGLINES`; krever shapely, fontTools, uharfbuzz og brotli) og `scripts/brand-assets.mjs` (PNG, favicon, app-ikoner, delingsbilder og sosiale medier med sharp).
  - `scripts/brand/make-logo.py` lager den gamle logoen (Bodoni) og ligger bare som arkiv.
- **Delingsbilder:** ett fast bilde per språk (`public/og/frontdor-<språk>.png`) som `src/lib/meta.ts` legger på hver side. Ikke bruk Next-konvensjonen `opengraph-image`: sider med egne openGraph-data overskriver den, og står da uten bilde.
- **Farger:** Deep Navy #071831 (hovedfarge), Pure White #FFFFFF (bakgrunn og kontrast) og Silver Grey #A6A9B0 (aksent), som tokenene `navy`, `cream` (hvit) og `silver` i `globals.css`. Sølv har 2,3:1 mot hvitt og 7,5:1 mot navy: bruk det på navy bunn og som pynt, aldri som tekst eller viktige ikoner på hvitt (der brukes navy). Ingen blå aksent. **Fonter** (`src/lib/fonts.ts`): Manrope SemiBold til overskrifter (`font-display`, samme familie som ordmerket) og Inter til tekst. Bodoni Moda brukes bare av eksempelbedriftene med serif-overskrifter (`font-demo-serif`, ikke forhåndslastet).
- **Skala på PC:** fra 1024 px med mus er rotskriften 80 % (`globals.css`), fordi Senay ville ha hele siden 20 % mindre. Skriv derfor størrelser i rem, ikke px, så de krymper med. Mobil og nettbrett har vanlig størrelse.

## Psykologi på siden (desember 2026)

Siden bruker velprøvd adferdspsykologi, men bare ærlig. Kildene er samlet i `docs/psykologi.md`.

- **Navnet følger besøkende (IKEA- og self-reference-effekten):** når noen bygger en skisse i byggeren øverst på forsiden, huskes navnet og bransjen i `sessionStorage` (`src/lib/sketch.ts`, bare i nettleseren til fanen lukkes; står på personvernsiden). `PersonalText` viser da navnet i prisoverskriften og avslutningen, og kontaktskjemaet fylles ut.
- **Ekte fremdrift (endowed progress / målgradient):** `SketchProgress` i avslutningen viser «Skisse ✓ → Gratis utkast → Live», men bare når skissen faktisk er laget.
- **Trygghet i de to første skjermene:** de fleste ser mest på toppen (NN/g). Linjen under byggeren tar bort risikoen: 0 kr for utkastet, klart innen tre virkedager, ingen binding.
- **Nysgjerrighet som lukkes med en gang:** overskrifter som stiller et spørsmål og svarer i samme seksjon («Hvor rask er denne siden? Vi målte den.»). Aldri klikkagn.
- **Lite overraskelsesmoment:** «Vis meg et tilfeldig eksempel» (`RandomDemoLink`).
- **Få valg (Hick):** menyen har fire punkter (`menuKeys` i `routes.ts`: Eksempler · Tjenester · Priser · Om oss) og «Gratis utkast». Hvorfor og Prosess er seksjoner på forsiden (`#hvorfor`, `#prosess`) og lenkes fra bunnen. Den siste seksjonen før bunnen (`CtaBand`) har én knapp, og byggeren ender i én knapp: «Få dette som gratis utkast».
- **En god slutt (peak-end):** når Formspree har tatt imot meldingen, byttes skjemaet med et takk-panel: en navy hake som tegner seg, «Takk, {fornavn}!» og tre steg (Senay tar kontakt innen 1 virkedag, gratis utkast innen 3 virkedager, du bestemmer selv om siden skal gå live). Fokus flyttes til overskriften. Uten Formspree-ID åpnes e-postprogrammet, og linjen sier ærlig at meldingen ikke er sendt før man trykker Send der.
- **Forbudt:**
  - falsk knapphet eller hast (nedtellinger, «bare 2 plasser igjen» som ikke er sant);
  - oppdiktede anmeldelser eller tall;
  - skamlegging («Nei takk, jeg vil ikke ha flere kunder»);
  - popup-er som hindrer lesing;
  - uendelig scroll.

  Det er ulovlig etter markedsføringsloven og EUs regler mot villedende praksis, og det skader tilliten.

## Eksempelsidene (desember 2026)

- **Fem maler** (`template` i `src/content/demos.ts`): `editorial`, `cinematic`, `poster`, `bento` og `magazine`. Hver bransjegruppe bruker tre til fem av dem (butikk har bare to eksempler, og to maler). Toppen per mal ligger i `src/components/demo/heroes/`, resten av siden i `sections/`, og `templates.tsx` kobler mal og topp.
- **Visningsskrift per eksempel** (`display`): `bodoni`, `instrument`, `fraunces`, `grotesk`, `bricolage` eller `manrope`. De står i `src/components/demo/fonts.ts`, alle med `preload: false`, og brødteksten er Inter. `letterWidth` i `kit.tsx` er målt bokstavbredde per skrift, og `fitSize()` bruker den til å la navn fylle bredden (plakat og bunn) uten å gå over kanten.
- **Dataene holdes unna nettleseren:** serveren lager `DemoView` (`demoView()`/`demoViews()`) og `DemoCopy` (`demoCopy(lang)`) og sender dem som props. Klientkomponenter (`LiveBuilder`, `DemoGallery`) importerer bare `demo-groups.ts`, aldri `demos.ts`.
- **`DemoSite`** er hele siden (bare `/demo/<slug>`, `live`: ekte ankerlenker). **`DemoPreview`** er toppen alene, skalert av `ScaledPreview` fra 1280 px (390 px under 480 px bredde).
- **Kontrast:** tekst på primærfargen står i full farge (`--d-on`), aldri med opasitet; `themeVars` og `readable()` i `kit.tsx` velger lys eller mørk tekst. Ren pynt (det store navnet i bunnen) står i `::before`.
- **Store rutenett:** 12 kolonner med `@3xl:gap-10` og større mellomrom først fra `@5xl`, ellers blir 11 mellomrom bredere enn flaten ved 768 px.
- **Ingen funksjoner vi ikke selger:** ingen anmeldelser, kalender eller handlekurv. Skjemaene er bare til visning og merket.
- **Utstillingsvinduet på forsiden** viser ekte skjermbilder (`public/shots/`) laget av `scripts/demo-shots.mjs` mot et ferdig bygg. `prebuild` varsler når de er eldre enn koden i `components/demo` eller `demos.ts`. Ta dem på nytt da.
- **Tekst på bilder** (filmatisk mal) holdes lesbar av skyggen `cin-shade` i `demo.css` (på mobil over hele bildet). axe ser ikke kontrast på bilder; `scripts/fx-check.mjs` måler den.

### Effekter (fx, desember 2026)

- **Bare på selve eksempelsiden** (`/demo/<slug>`), bare på PC med mus (`LARGE_SCREEN` og `(pointer: fine)`), aldri med redusert bevegelse. Forhåndsvisningene (forsiden, galleriet, bransjesidene), mobil og nettbrett er som før.
- **Levende bakgrunn per mal** (`backdropFor` i `src/components/demo/fx/palette.ts`; `backdrop` per eksempel i `demos.ts` overstyrer, `"none"` slår av): plakat Grainient, redaksjonell Aurora, magasin Silk, filmatisk Light Rays, bento Dot Grid. Ren WebGL2, ingen nye pakker.
- **Slik henger det sammen:**
  - serveren lager `Backdrop` (et stille CSS-lag i samme farger, `data-fx-backdrop` og `data-fx-colors`), og `DemoSite` gir det til toppen som `ctx.backdrop`, så palettkoden aldri havner i byggeren på forsiden;
  - `FxMount` (bare i `DemoSite`) henter effekten med `import()` etter `load` og ledig tid, og lerretet tones inn over det stille laget (500 ms);
  - løkka (`run()` i `fx/gl.ts`) står stille utenfor skjermen og i skjult fane, og Dot Grid også når pekeren er i ro. Oppløsningen er kappet til 1,5×.
- **Pekereffekter** (`fx/pointer.ts`, hentes av `FxMount` når siden har `data-fx`), satt bare når `ctx.live`:
  - `data-fx="spotlight"`: et mykt lys som følger pekeren (tjenestekortene og bento-rutene), under innholdet så teksten ikke tones;
  - `data-fx="magnet"`: hovedknappen i toppen (`HeroButtons`) trekkes høyst 6 px mot pekeren og glir uten sprett (`transform`, så den ikke krasjer med `translate` i `d-press`);
  - glansen over bildene: `<Photo glare={ctx.live}>`, ren CSS i `demo.css`, én gang ved hover (300 ms).
- **Kontrast:** fargene kommer fra temaet og flyttes i OKLab til de har minst 5:1 mot teksten (`guard()` i `palette.ts`; Dot Grid er pynt og masket bort fra teksten). `node scripts/fx-check.mjs` mot et ferdig bygg (`--all` for alle 30) måler teksten i toppen med og uten effekten, i flere bilder, på PC og mobil. Den tester også løkkene, pekereffektene og at forhåndsvisningene er uten effekter. Den skal vise «Alt i orden».
- **Lisens:** effektene er tilpasset fra React Bits ([MIT + Commons Clause](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md), kopi i `fx/LICENSE-react-bits.md`). Lov: bruke dem i nettsider, også betalte kundesider. Ikke lov: selge, underlisensiere eller dele komponentene selv, alene, i en pakke eller som en portert versjon (for eksempel en mal- eller komponentpakke).
  - Merknaden står øverst i hver fil og skal bli stående.
  - I bakgrunnene står den også som første linje etter `#version` i shaderen. Shaderen er en tekststreng, så merknaden følger med til nettleseren; vanlige kommentarer, også `/*! */`, fjernes når bygget minimeres.
- **Ny effekt:**
  1. lag `fx/<navn>.ts` som eksporterer `mount(host, colors)` og returnerer en stoppfunksjon (bruk `createCanvas`, `link` og `run` fra `fx/gl.ts`), med lisensmerknaden øverst og i shaderen hvis koden er hentet fra et sted;
  2. legg navnet i `Backdrop` (`demo-groups.ts`) og `loaders` (`FxMount.tsx`);
  3. legg fargene i `fxColors` og det stille laget i `stillBackground` (`palette.ts`);
  4. kjør fx-check.

## Om oss og tomrom

- Om oss (`src/views/AboutView.tsx`) har Senays stemme i jeg-form, hvorfor Frontdor finnes, fakta og verdiene. Teksten står i `about` i `src/content/<språk>.ts`.
- **Det bare Senay vet, skrives aldri som gjetning**, men som `[fyll inn: …]`. `FillText` (`src/components/Fill.tsx`) viser det som et stiplet merke.
- `scripts/check-blanks.mjs` (i `prebuild`) lister alle tomrom. Den **stopper produksjonsbygget på Vercel** (`VERCEL=1` og `VERCEL_ENV=production`) så lenge det finnes ett, og **stopper alltid** hvis et tomrom står i chatten, i `meta` eller i `about.paragraphs` (som også er chatsvaret).
- Portrettet: `brand.portrait` i `src/content/brand.ts` (null til Senay sender et bilde; da vises et navy felt med logosymbolet).
- Bruk «Senay» eller «jeg» om eieren, ikke pronomen.

## Språk

**Lanseringsspråk er norsk og engelsk.** Svensk (`/sv`), dansk (`/da`) og finsk (`/fi`) er bygget, men skjult til Senay har kunder der og en morsmålsleser har lest teksten. Ikke slett koden.

- **Skjult betyr:** `publicLangs` i `src/lib/routes.ts` er `["no", "en"]`. Skjulte språk får `noindex` (`RootShell` og `LocalRoute`), står ikke i sidekartet, hreflang eller språkvelgeren, og 404-siden lenker ikke til dem. `robots.txt` stenger dem ikke, ellers ser Google aldri noindex. Chatten svarer bare på norsk og engelsk på de offentlige sidene.
- **Vise et språk igjen:** legg det til i `publicLangs`, skriv om teksten til det lokale budskapet, og legg inn prisene i den lokale valutaen.

Norsk ligger på roten og engelsk på `/en`. Nordsamisk (`se`) kommer kanskje senere.

- **Adressene** står i `src/lib/routes.ts` (`Lang`, `langs`, `langInfo`, `paths`). Svensk, dansk og finsk har lokale adresser (`/sv/priser`, `/da/ydelser`, `/fi/hinnat` …). Bransjen i adressen (`frisor`) er lik på alle språk.
- **Rutene:** norsk og engelsk har én fil per side. Svensk, dansk og finsk har én felles rute per språk: `src/app/(sv)/sv/page.tsx` (forsiden) og `src/app/(sv)/sv/[...path]/page.tsx`, som kaller `localRoute()` i `src/views/LocalRoute.tsx`.
- **Teksten:** `src/content/<språk>.ts` (typen `Content`), `demos.<språk>.ts` (de 30 eksempelbedriftene) og `chat.<språk>.ts` (chat-assistenten). TypeScript sier fra hvis noe mangler.
- **Prisene (endelige, 03.12.2026):** 4 599 kr når siden går live + 799 kr/mnd, ingen binding (engelsk «NOK 4,599 when it goes live + NOK 799/mo, no lock-in»). De står i `priceTable` i `src/content/shared.ts`, og `money(lang)` gir ferdige tekster. Skriv alltid `m.website` og `m.perMonth`, aldri beløpet for hånd, og ingen omregninger («kr om dagen»). Skjulte språk viser den norske prisen merket «NOK».
- **Språkvelgeren** ligger i menyen (fra 640 px), i mobilmenyen og nederst på hver side, og går til samme side på det andre språket (`translatePath`). Den viser bare `publicLangs` (`switcherLangs`).
- **Nytt språk (f.eks. samisk):** legg det til i `routes.ts`, lag `content/<språk>.ts`, `demos.<språk>.ts` og `chat.<språk>.ts`, kopier rute-gruppen `src/app/(sv)`, legg taglinen inn i `brand.ts` og `TAGLINES` i `scripts/brand/make-identity.py`, og lag logoene på nytt (`make-identity.py`, så `brand-assets.mjs`). Samisk trenger `latin-ext` i fontene (`src/lib/fonts.ts`).
- **Kvalitet:** svensk, dansk og finsk er skrevet nøye, men skal leses av en med språket som morsmål før de vises (TODO).

## Verktøy

MCP-serverne står i `.mcp.json` og er slått på i `.claude/settings.json`. De lastes når en økt starter.

| Verktøy | Hva det gir | Merk |
|---|---|---|
| **playwright** (`@playwright/mcp`, låst versjon i `scripts/playwright-mcp.sh`) | Se resultatet: `browser_navigate`, `browser_resize` (390×844 = mobil, 1440×900 = PC), `browser_take_screenshot`, `browser_evaluate`, `browser_console_messages`, `browser_emulate_media` (redusert bevegelse) | Bruker Chromium i `/opt/pw-browsers` med `--no-sandbox` (vi kjører som root). Test uten Claude: `scripts/playwright-mcp.sh --port 8931` |
| **context7** (`https://mcp.context7.com/mcp`) | Oppdatert dokumentasjon for Motion, React, Tailwind osv.: `resolve-library-id`, så `query-docs` | Den delte gratiskvoten er brukt opp. Trenger en gratis nøkkel fra context7.com, lagret som nettverkshemmelighet for `mcp.context7.com` (Authorization: Bearer). For Next.js: bruk `node_modules/next/dist/docs/` |
| Figma (connector) | Lese rammer eieren designer | View-sete: bare 6–20 kall i måneden. Bruk sparsomt |
| Vercel (connector) | Utrullinger og logger | Må kobles til i den nye Claude-kontoen, med Vercel-kontoen som eier prosjektet |
| Bilder | Eksempelsidene: `public/demo/<slug>-hero.jpg` osv. (se README) | Pexels API er valgt (gratis), men venter på nøkkel: header `Authorization: <nøkkel>` uten prefiks for `api.pexels.com`, og `images.pexels.com` må åpnes i nettverket. Last ned og legg bildene i `public/` – aldri lenk direkte. Higgsfield er nesten tom for kreditter |

Lokal testing: `npm run build`, så `npx next start -p 3200`. Stopp gamle servere først (`pkill -f next-server`). En gammel server som fortsatt kjører, viser gammel HTML som peker på filer som ikke finnes lenger, og alle målinger blir feil.

## Bevegelse

Ett felles system for Frontdor-siden og alle eksempelsidene. Biblioteket er **Motion** (`motion`, låst versjon i `package.json`), men bare de små delene.

| Fil | Innhold |
|---|---|
| `src/lib/motion/presets.ts` | `EASE`, `DURATION` (0.2 / 0.4 / 0.5 s), `DISTANCE` (24 px PC, 12 px mobil), `STAGGER` (0.08 s), presetene `fade`, `slideUp`, `scale` |
| `src/app/globals.css` | De samme verdiene som CSS-variabler (`--motion-ease`, `--motion-fast/base/slow`, `--motion-distance`), Tailwind-klassen `ease-calm`, det skjulte utgangspunktet (`[data-motion-pending]`), sideovergangene og reglene for redusert bevegelse |
| `src/lib/motion/engine.ts` | `reveal()` og `revealWithCss()` – motoren. Henter `motion/mini` (3 kB) først når siden er ferdig lastet |
| `src/lib/motion/parallax.ts` | `parallax()` med `scroll` fra hovedpakken. Lastes bare med `import()` på store skjermer |
| `src/components/motion/` | `Reveal`, `Stagger`, `ScrollParallax`, `PageTransition`, `useReducedMotion`, `useIsSmallScreen`, `useMediaQuery` |
| `src/app/(no)/template.tsx`, `src/app/(en)/en/template.tsx` | Sideovergangene (lages på nytt ved hver navigasjon) |
| `src/components/demo/DemoMotion.tsx` + `demo-motion.css` | Eksempelsidene: merk elementer med `data-motion="rise"`, `"stagger"` eller `"image"` |

### Slik brukes det

```tsx
import { Reveal, Stagger, ScrollParallax } from "@/components/motion";

// Tones inn når det scrolles til syne (standard: slideUp, 500 ms).
<Reveal>…</Reveal>
<Reveal preset="fade" delay={120} className="lg:col-span-7">…</Reveal>

// Barna kommer etter hverandre. Rader i et rutenett kommer samlet, på mobil kort for kort.
<Stagger as="ul" className="grid gap-6 md:grid-cols-3" step={80}>
  {items.map((item) => <li key={item.id}>…</li>)}
</Stagger>

// Rolig parallakse, bare fra 1024 px. Gjør laget litt større enn rammen, så kantene aldri vises.
// axis="x" flytter sidelengs (utstillingsvinduet: radene glir hver sin vei, amount ±28).
<div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
  <ScrollParallax amount={20} className="absolute inset-x-0 -inset-y-6">
    <Image src={…} alt="" fill className="object-cover" />
  </ScrollParallax>
</div>
```

- **Toppen av siden** (det første man ser) animeres med CSS, ikke med JavaScript: `.hero-in` + `.hero-in-2/3/4`, `.word-rise` (forsiden), `.door-draw` (dørkarmen i `PageHero`: tre streker, ferdig på 500 ms), `.dm-rise` + `.dm-d1–d4` (eksempelsidene). De starter på opasitet 0.01, aldri 0, så nettleseren regner innholdet som synlig med en gang (LCP).
- **Hero bare ved første visning i økta:** et lite fast skript i `<head>` (`RootShell`) setter `html[data-intro="done"]` når `sessionStorage['frontdor:intro']` finnes. Da står `.hero-in` og `.word-rise` stille. Første gang settes attributtet 700 ms etter `DOMContentLoaded`, så animasjonen (400 ms, 60 ms mellom leddene) får spille ferdig. Det samme gjelder `.door-draw`.
- **Egen kode:** `useEffect(() => reveal(el, { preset: "scale" }), [])`. Funksjonen returnerer oppryddingen selv.
- **Sideoverganger** er automatiske for alle lenker (React `<ViewTransition>`). Bare opasitet: den gamle siden tones ut på 150 ms, den nye inn på 220 ms, uten forsinkelse og uten forskyvning. Nettlesere uten støtte bytter side som vanlig.
- **Små overganger** i Tailwind: `transition-… duration-200 ease-calm`. Felles knappeklasser står i `src/lib/ui.ts`:
  - `press`: løft ved hover og 97 % ved trykk, 200 ms. Alle knapper bruker den (eller `btnPrimary`/`btnArrow`/`btnCompact`, som har den innebygd);
  - `pressFlat`: bare 97 % ved trykk, til knapper i scrollbokser der løftet ville bli klippet;
  - `pressStates`: bare tilstandene, når overgangslisten må skrives selv (chatknappen);
  - `ease` (inn) og `easeIn` (ut): det som lukkes, går raskere og med `easeIn`.
- **Mobilmenyen** (`Header.tsx`): overlegget 200 ms, punktene 25 ms etter hverandre og ferdige innen 300 ms (`itemTiming`), lukking 150 ms samtidig med `easeIn`. Bare CSS-overganger, så den kan avbrytes midt i.
- **Språkmenyen:** `origin-top-right`, opasitet og `scale` 0.97 → 1 på 160 ms. Esc gir fokus tilbake til knappen.
- **FAQ** (`Faq.tsx`): vanlig `<details>`, så tastatur og skjermleser er som før. Høyden animeres i CSS med `::details-content` (grid-rader 0fr → 1fr og `content-visibility` med `allow-discrete`, 250 ms). Nettlesere uten støtte åpner og lukker straks.
- **Løkker** (pulsen, lysstripen og illustrasjonene i eksemplene) står på pause utenfor skjermen (`data-paused` fra `DemoMotion`). De levende bakgrunnene (fx) stopper selv utenfor skjermen og i skjult fane. Markører blinker et fast antall ganger og blir stående.

### Grensene

| Hva | Grense |
|---|---|
| Klikk, hover, menyer, faner, trekkspill | ≤ 300 ms (`--motion-fast` 200 ms er standard) |
| Hero og store flater (Reveal, takk-panelet, byggeren) | ≤ 500 ms (`--motion-slow`) |
| Det som brukes ofte (menyer, knapper, sidebytte) | ingen forsinkelse før det starter |
| Løkker | ingen evige løkker utenom eksempelsidenes scener, og de står på pause utenfor skjermen |

Bevisste unntak: Ken Burns i eksempelbildene (1,6 s, stemning i de oppdiktede sidene), byggeforløpet i byggeren (3 × 420 ms, en fortelling og ikke én overgang) og chatvinduet (380 ms, stor flate).

### Reglene (må holdes)

1. **Rolig, mykt og premium.** Én kurve (`--motion-ease` / `EASE` / `ease-calm`) og tre varigheter.
2. **Aldri sprett.** Ingen kurve eller keyframe går forbi målet og tilbake (ikke `cubic-bezier` med y over 1, ingen `scale(1.08)` på vei til 1). Feilristingen i skjemaet (`.shake`) er det eneste unntaket.
3. **Siden ser ferdig ut uten animasjon.** Serveren viser alt. Bare innhold under skjermkanten skjules, og bare av JavaScript (`data-motion-pending`). Uten JavaScript, ved utskrift og ved redusert bevegelse vises alt.
4. **`prefers-reduced-motion`: ingenting beveger seg.** Hver ny CSS-animasjon skal ha `motion-reduce:` eller en linje i reduced-motion-blokken i `globals.css`. Også løkker som `animate-pulse`.
5. **Mobil:** kortere avstand (12 px), ingen parallakse, mindre zoom.
6. **Lighthouse (mobil) skal ikke under 90** på `/`, `/en`, `/priser` og `/demo/frisor`. All JavaScript som lastes ved oppstart, forsinker LCP i målingen, så hver kB teller.
7. **Ingen Motion-kode ved oppstart.** Motoren henter `motion/mini` med `import()` etter at siden er lastet (ingenting animeres før man scroller). Hovedpakken (`import … from "motion"`) bare i filer som lastes med `import()`: Turbopack klarer ikke å fjerne ubrukt kode fra den (målt: 25–54 kB ekstra). Ikke bruk `motion/react` / `<motion.div>` (rundt 43 kB). Statisk `import { animate } from "motion/mini"` kostet 3–4 kB ved oppstart og nok til at forsiden falt under 90.
8. **Toppbildet på en side** (LCP) skal ha `preload`, ikke lazy loading. `DemoSite` har `preloadHero` til dette, bare på selve eksempelsiden.

### Sjekk før du pusher

```bash
npx tsc --noEmit && npm run lint && npm run build
npx next start -p 3200 &
node scripts/motion-check.mjs   # uten JS, redusert bevegelse, alt synlig etter scrolling, parallakse, sideoverganger
```

Lighthouse (mobil): ta median av minst tre kjøringer. Én kjøring svinger ±3–4 poeng. Sammenlign helst gammel og ny versjon vekselvis på to porter.

Målt 17.11.2026 (Lighthouse 13.5, mobil, lokal produksjonsbygg):

| Side | Før bevegelsessystemet | Etter |
|---|---|---|
| `/` | 89–91 | 91 |
| `/en` | 90–91 | 90–93 |
| `/priser` | 94 | 93 |
| `/demo/frisor` | 91 | 91 |

JavaScript ved oppstart: +0,9–1,5 kB gzip per side (174,4 → 175,9 kB på forsiden).

Målt 01.12.2026 etter fem språk og kortere forside (Lighthouse 13.5, mobil, median av tre, produksjonsbygg med `VERCEL_ENV=production`):

| Side | Hastighet | Tilgjengelighet | Beste praksis | SEO |
|---|---|---|---|---|
| `/` | 91 (92, 90, 91) | 100 | 100 | 100 |
| `/en` | 90 (89, 90, 92) | 100 | 100 | 100 |
| `/sv` | 92 (90, 92, 95) | 100 | 100 | 100 |
| `/priser` | 91 (91, 97, 91) | 100 | 100 | 100 |
| `/demo/frisor` | 93 (92, 93, 93) | 100 | 100 | 69 (noindex med vilje) |

Mål med et bygg der `VERCEL_ENV=production`, ellers trekker noindex SEO-tallet ned på alle sider.

Målt 02.12.2026 etter psykologi-endringene (samme oppsett): `/` 90 (93, 89, 90), `/en` 90, `/sv` 90, `/priser` 94, `/demo/frisor` 93. Tilgjengelighet, beste praksis og SEO er uendret.

Målt 02.12.2026 etter den nye merkevaren (Manrope og Inter i stedet for Bodoni og Jost, samme oppsett):
- `/` 92 (92, 96, 92; en første kjøring mot kald server ga 45 og er målt på nytt);
- `/en` 92;
- `/sv` 93;
- `/priser` 96;
- `/demo/frisor` 93.

Tilgjengelighet, beste praksis og SEO er uendret.

Målt 04.12.2026 etter lanseringen i Norge (bare norsk og engelsk, ny H1, samme oppsett): `/` 93 (91, 93, 93), `/en` 93, `/priser` 96, `/demo/frisor` 93. Tilgjengelighet, beste praksis og SEO er uendret.

Målt 04.12.2026 etter UX- og animasjonsfinpussen (samme oppsett): `/` 92 (92, 92, 92), `/en` 92, `/priser` 96, `/demo/frisor` 93. Tilgjengelighet, beste praksis og SEO er uendret.

Målt 06.12.2026 etter premium-eksemplene (samme oppsett): `/` 95 (95, 95, 95), `/en` 95, `/priser` 96, `/demo/frisor` 93 (96, 93, 92), `/om` 96. Tilgjengelighet 100, beste praksis 100 og SEO 100 (69 på eksempelsidene, noindex med vilje). JavaScript ved oppstart: 184,4 kB på forsiden (ned fra 239,5), fordi eksempeldataene ikke lenger sendes til nettleseren. axe: 0 funn på 55 sider i 5 bredder og på alle 30 eksempelsidene; ingen sideveis scrolling fra 320 til 1440 px.

Målt 08.12.2026 etter effektene (fx), mobil, median av tre, vekselvis med versjonen før (i parentes):
- `/` 95 (94);
- `/demo/frisor` 92 (92);
- `/demo/neglsalong` 95 (92);
- `/demo/tannlege` 93 (92);
- `/demo/pizzeria` 86 (88; spredning 86–95 i begge);
- `/demo/restaurant` 79 (79).

Effektene endrer ikke tallene; pizzeria og restaurant var under 90 fra før (se OVERLEVERING, del 5). JavaScript ved oppstart: 200,6 kB på `/` (200,5) og 188,4 kB på eksempelsidene (187,9); selve effektene lastes bare på PC, etter at siden er ferdig. axe: 0 funn på alle 30 eksempelsidene (PC med effekter og mobil); ingen sideveis scrolling fra 320 til 1440 px; `fx-check --all`: alt i orden.
