# Personvernerklæring: utkast (A8)

> **UTKAST. Ikke publisert, og ikke juridisk rådgivning.** Teksten skal leses av en advokat (B4) og fylles ut av Senay (B3) før den erstatter personvernsiden. Til da gjelder siden som står i `privacy` i `src/content/no.ts`.

- **Grunnlag.** Skrevet 08.12.2026 ut fra det koden på `fix/revisjon` faktisk gjør. Det er kontrollert med `node scripts/privacy-check.mjs`: 0 informasjonskapsler, 0 tredjeparter, og bare `frontdor:skisse` etter byggeren. Utgangspunktet er utkastet i revisjonen (PRIV-01, -02, -04 og -05).
- **Senays beslutninger 08.12.2026 som er med:**
  - kontaktskjemaet bruker e-post (mailto), ikke Formspree;
  - henvendelser som ikke blir kunde, slettes etter 12 måneder;
  - nettsiden lagrer bare `frontdor:skisse` i nettleseren. Inntoningen lagrer ingenting.
- **`[fyll inn: …]`** er opplysninger bare Senay, advokaten eller regnskapsføreren kan gi. Ingenting er gjettet.
- **Slik publiseres den:**
  1. Advokaten godkjenner teksten.
  2. Hver `###`-overskrift under blir én rad i `privacy.sections` i `src/content/no.ts` (`title` og `text`). Teksten er skrevet uten punktlister, så den kan limes rett inn.
  3. Den engelske versjonen skrives i `en.ts` etter at den norske er godkjent. Svensk, dansk og finsk venter til språkene vises.
  4. Sett datoen, og kjør `node scripts/privacy-check.mjs`.

---

## Personvernerklæring for Frontdor

*Sist oppdatert: [fyll inn: dato]*

### Hvem er ansvarlig

Behandlingsansvarlig er [fyll inn: juridisk navn, med Senays etternavn], org.nr. [fyll inn], [fyll inn: forretningsadresse]. Frontdor er navnet vi driver under. Du når oss på post.frontdor@gmail.com.

### Når du kontakter oss

Når du tar kontakt, får vi bedriftsnavnet, e-postadressen eller telefonnummeret ditt, navnet ditt hvis du oppgir det, og meldingen du skriver. Vi bruker opplysningene til å svare deg og til å lage et gratis utkast hvis du ber om det. Grunnlaget er [fyll inn etter advokatens råd: at du ber oss om noe før en eventuell avtale (personvernforordningen artikkel 6 nr. 1 b) / vår berettigede interesse i å svare bedrifter som kontakter oss (artikkel 6 nr. 1 f)]. Det er frivillig å kontakte oss, men uten kontaktopplysninger kan vi ikke svare deg.

### Kontaktskjemaet

Kontaktskjemaet sender ingenting selv. Når du trykker Send, åpnes e-postprogrammet ditt med meldingen ferdig utfylt, og ingenting er sendt før du sender e-posten der. E-posten kommer til oss i Gmail og lagres der.

### Når du blir kunde

Blir du kunde, behandler vi avtalen, e-postene og fakturaene. Vi bruker dem til å levere tjenesten og føre regnskap. Grunnlaget er avtalen med deg (artikkel 6 nr. 1 b) og plikten vi har etter bokføringsloven (artikkel 6 nr. 1 c).

### Tekniske logger

Når du besøker nettsiden, registrerer driftsleverandøren IP-adressen din, hvilken nettleser du bruker, adressen du besøkte og tidspunktet. Vi bruker loggene til å holde siden i drift og trygg. Grunnlaget er vår berettigede interesse i en stabil og sikker nettside (artikkel 6 nr. 1 f).

### Hvor lenge vi lagrer

Henvendelser som ikke blir til et kundeforhold, sletter vi 12 måneder etter siste kontakt. Er du kunde, lagrer vi avtalen og e-postene så lenge kundeforholdet varer, og regnskapsopplysninger så lenge bokføringsloven krever, i dag [fyll inn etter regnskapsførerens råd: f.eks. 5 år etter regnskapsårets slutt for bilag]. Tekniske logger slettes automatisk av driftsleverandøren etter [fyll inn: lagringstid hos Vercel på planen du bruker].

### Hvem som får tilgang

Vi selger aldri opplysninger og deler dem ikke med andre til markedsføring. To leverandører behandler opplysninger på våre vegne: Vercel Inc., som drifter nettsiden og har de tekniske loggene, og Google, som leverer e-posten (Gmail) der henvendelsene dine kommer inn. [fyll inn: bekreft at det finnes databehandleravtale med begge]

### Overføring til land utenfor EØS

Vercel og Google kan behandle opplysninger i USA. Overføringen skjer [fyll inn etter sjekk: til selskaper som er sertifisert under EU–US Data Privacy Framework / med EUs standard personvernbestemmelser (SCC)].

### Informasjonskapsler og lagring i nettleseren

Nettsiden bruker ingen informasjonskapsler og ingen analyse- eller annonseverktøy. Bruker du skissebyggeren på forsiden, lagres navnet og bransjen du skrev i nettleserens øktlager (sessionStorage) under navnet frontdor:skisse. Da kan vi vise navnet lenger ned på siden og fylle ut kontaktskjemaet for deg. Det sendes ikke til oss og slettes når du lukker fanen. Går du videre fra byggeren til kontaktsiden, står navnet og bransjen også i adressen til siden, og kan derfor havne i de tekniske loggene.

### Lukkede forhåndsvisninger

Sender vi deg en lenke til en lukket forhåndsvisning av et utkast, setter den én nødvendig informasjonskapsel, frontdor_preview, som husker at du har åpnet lenken. Den inneholder ingen opplysninger om deg og slettes etter 24 timer. Den brukes bare på forhåndsvisningene, ikke på frontdor.no.

### Chat-assistenten

Chat-assistenten svarer fra en fast tekstsamling som kjører i nettleseren din. Det du skriver, sendes ikke til oss eller andre og lagres ikke. Samtalen forsvinner når du lukker eller laster inn siden på nytt.

### Skrift og bilder

All skrift og alle bilder lastes fra vår egen server. Nettsiden henter ingenting fra tredjeparter, for eksempel Google Fonts.

### Dine rettigheter

Du kan be om innsyn i opplysningene vi har om deg, og om å få dem rettet, slettet, begrenset eller utlevert (dataportabilitet). Du kan også protestere mot behandling som bygger på vår berettigede interesse. Skriv til post.frontdor@gmail.com, så svarer vi innen en måned. Mener du at vi behandler opplysningene dine i strid med regelverket, kan du klage til Datatilsynet (datatilsynet.no).

### Endringer

Endrer vi denne erklæringen, oppdaterer vi datoen øverst.

---

## Hva som er nytt sammenlignet med dagens personvernside

| Dagens side | Utkastet |
| --- | --- |
| «Via tjenesten Formspree, eller via ditt eget e-postprogram» | Bare e-post (mailto). Formspree er ikke i bruk. |
| «Sletter dem når de ikke lenger trengs» | 12 måneder for henvendelser, bokføringsloven for kunder, Vercels tid for logger |
| Ingen grunnlag, leverandører eller overføring | Grunnlag per behandling, Vercel og Google, overføring til USA |
| Ingen juridisk navn, org.nr. eller adresse | `[fyll inn]` til ENK-en er registrert |
| Tekniske logger nevnes ikke | Egen del, med at navnet fra byggeren kan stå i adressen |
| — | Informasjonskapselen på lukkede forhåndsvisninger |

Dagens side nevner fortsatt Formspree. Det stemmer ikke lenger, og setningen forsvinner når utkastet publiseres.

## Notater til advokaten og Senay (ikke en del av teksten)

- **Grunnlag for henvendelser.** Velg b eller f. Kontaktpersoner hos bedrifter behandles ofte etter f. Velges f, må interessen stå i teksten, og det gjør den.
- **12 måneder (Senays beslutning).** Slettingen må faktisk skje. Forslag: gi henvendelser en egen etikett i Gmail, og søk etter `label:henvendelse older_than:12m` én gang i måneden. Tråder som ble kunde, flyttes til en annen etikett.
- **Gmail.** Revisjonen (INF-05) peker på at en vanlig Gmail-konto ikke har databehandleravtale. Med Google Workspace eller e-post på domenet (post@frontdor.no) får du en. Avklar før lansering, og rett leverandørdelen etter valget.
- **Vercel.** Lagringstiden for logger avhenger av planen. Hobby-planen tillater heller ikke kommersiell bruk (INF-02), så planen må velges først. Fyll så inn tiden.
- **Upstash** (databasen for engangslenkene til forhåndsvisningene) lagrer bare en tilfeldig lenke-ID og et tidspunkt, ingen personopplysninger. Den er derfor ikke nevnt som leverandør. Advokaten bekrefter.
- **frontdor_preview** er strengt nødvendig for tjenesten brukeren ber om (å se et utkast), og trenger etter vår forståelse ikke samtykke. Advokaten bekrefter.
- **Omfang.** Teksten gjelder frontdor.no. Kundesidene trenger egne erklæringer, og databehandleravtalen står i vilkårsutkastet (`docs/vilkar-utkast.md`, punkt 10).
