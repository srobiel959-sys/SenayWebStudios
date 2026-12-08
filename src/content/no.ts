// Norsk innhold. De andre språkene (en.ts, sv.ts, da.ts, fi.ts) har nøyaktig samme oppbygning (typen Content).
// Felter merket «TODO» må bekreftes før lansering.

import { brand, draftDays, lighthouse, money } from "./shared";

// Prisene skrevet på norsk: «4 599 kr», «799 kr/mnd».
const m = money("no");
/** Ved prisene: kunden kjøper og betaler domenet selv, og Frontdor setter det opp gratis (Senays beslutning 08.12.2026). */
const domainNote = "Domenet kjøper og betaler du selv, og vi setter det opp gratis.";

export const no = {
  site: {
    tagline: brand.tagline.no,
    description:
      `${brand.name} lager raske nettsider for bedrifter ${brand.area.no}. Vi lager nettsiden gratis. Er du fornøyd, betaler du ${m.website} når den går live og ${m.perMonth} for drift. Ingen binding.`,
    locale: "nb_NO",
  },

  nav: {
    home: "Forside",
    why: "Hvorfor nettside",
    demos: "Eksempler",
    services: "Tjenester",
    process: "Prosess",
    pricing: "Priser",
    about: "Om oss",
    contact: "Kontakt",
    privacy: "Personvern",
  },

  ui: {
    skipToContent: "Hopp til innhold",
    homeLabel: `${brand.name}, til forsiden`,
    mainMenu: "Hovedmeny",
    mobileMenu: "Mobilmeny",
    openMenu: "Åpne meny",
    closeMenu: "Lukk meny",
    requestQuote: "Få et gratis utkast",
    requestQuoteShort: "Gratis utkast",
    language: "Språk",
    chooseLanguage: "Velg språk",
    readMore: "Les mer",
    getInTouch: "Ta kontakt",
    footerPages: "Sider",
    footerContact: "Kontakt",
    sendInquiry: "Send en henvendelse →",
    footerMenu: "Bunnmeny",
    orgNr: "Org.nr.",
    sellerHeading: "Selgeropplysninger",
    startHere: "Start her",
    youGet: "Du får",
    you: "Du",
    we: "Vi",
    step: "Steg",
    included: "Inkludert",
    notIncluded: "Ikke inkludert",
    whatsIncluded: "Hva som er inkludert",
    downside: "Ulempe",
    upside: "Fordel",
    questions: "Spørsmål",
    whatYouWonder: "Vanlige spørsmål",
  },

  meta: {
    home: { title: `${brand.name} – nettsider for bedrifter ${brand.area.no}`, description: "" },
    why: {
      title: "Hvorfor nettside",
      description:
        "Kundene søker før de ringer. Med en nettside dukker bedriften din opp når de leter.",
    },
    demos: {
      title: "Eksempler",
      description: "Eksempler på nettsider for 30 bransjer, fra frisør og kafé til elektriker og tømrer.",
    },
    services: {
      title: "Tjenester",
      description:
        "Design, utvikling, synlighet i søk og drift av nettsiden, fra én leverandør.",
    },
    process: {
      title: "Prosess",
      description: "Fire steg fra første samtale til ferdig nettside. Prisen er kjent før vi starter.",
    },
    pricing: {
      title: "Priser",
      description: `Én pakke: ${m.zero} for å lage nettsiden, ${m.website} når den går live og ${m.perMonth} for drift og vedlikehold. Ingen binding.`,
    },
    about: {
      title: "Om oss",
      description:
        `${brand.name} lager raske nettsider for bedrifter ${brand.area.no}. Du har samme kontaktperson hele veien.`,
    },
    contact: {
      title: "Kontakt",
      description: "Fortell kort om bedriften din, så tar vi kontakt om ny nettside.",
    },
    privacy: { title: "Personvern", description: `Slik behandler ${brand.name} personopplysninger.` },
  },

  // -------------------------------------------------------------------------
  // Forside
  // -------------------------------------------------------------------------
  hero: {
    // H1 er taglinen. Spørsmålet står som en mindre linje under (ikke en overskrift).
    title: brand.tagline.no,
    question: "Kundene googler deg. Hva finner de?",
    lead: "Skriv inn navnet på bedriften din og se hvordan nettsiden kan bli.",
    primaryCta: "Få et gratis utkast",
    secondaryCta: "Se hvordan det fungerer",
    scrollHint: "Rull ned",
    reassurance: `${m.zero} for utkastet · Vanligvis klart innen ${draftDays} virkedager · Ingen binding`,
  },
  // «Din nettside, live» øverst på forsiden.
  builder: {
    nameLabel: "Bedriftens navn",
    namePlaceholder: "Navnet på bedriften din",
    industryLabel: "Bransje",
    build: "Bygg nettsiden min",
    fallbackName: "Din bedrift",
    hint: "Nettsiden oppdateres mens du skriver.",
    steps: ["Design", "Tekst", "Mobil", "Ferdig"],
    srPreview: "Forhåndsvisning av nettsiden for {navn}.",
    doneTitle: "Dette er en rask skisse.",
    doneText: `Den ekte nettsiden lager vi gratis, vanligvis innen ${draftDays} virkedager.`,
    doneCta: "Få dette som gratis utkast",
    contactMessage: "Jeg vil ha en nettside som skissen for {bransje}.",
  },
  // Egne sider per bransje (/nettside-for/[slug]). {bransje} byttes ut med bransjenavnet.
  industry: {
    eyebrow: "Nettside for {bransje}",
    title: "Nettside for {bransje}",
    lead: `Vi lager nettsiden gratis. Du får vanligvis et utkast innen ${draftDays} virkedager og betaler bare hvis du vil ha den live: ${m.website} når den går live og ${m.perMonth} for drift. Ingen binding. ${m.vat}`,
    metaDescription: `Nettside for {bransje}: gratis utkast, vanligvis innen ${draftDays} virkedager, ${m.website} når den går live og ${m.perMonth}. Ingen binding, og du eier siden.`,
    primaryCta: "Få et gratis utkast",
    needsTitle: "Dette bør nettsiden din ha",
    needsLead: "Dette ser kundene etter når de finner deg på Google. Vi bygger det inn fra start.",
    exampleTitle: "Slik kan den se ut",
    exampleNote: "Bedriften i eksemplet er oppdiktet. Din nettside lages fra bunnen av.",
    openExample: "Åpne eksemplet i full størrelse",
    pricingTitle: "Hva det koster",
    otherTitle: "Andre bransjer",
    footerTitle: "Bransjer",
    allIndustries: "Alle bransjer",
    needs: {
      beauty: ["Timebestilling på nett, døgnet rundt", "Behandlinger og priser samlet", "Bilder som viser stemningen", "Åpningstider og veibeskrivelse"],
      health: ["Timebestilling eller enkel kontakt", "Hva dere behandler, forklart enkelt", "Hvem som jobber der", "Adresse, parkering og åpningstider"],
      food: ["Meny og priser som er lette å lese", "Åpningstider og hvor dere ligger", "Bordbestilling eller bestilling", "Bilder av maten og stedet"],
      trades: ["Tjenestene dine forklart kort", "Skjema for å be om tilbud", "Bilder fra jobber dere har gjort", "Hvilke områder dere dekker"],
      services: ["Hva dere tilbyr, og for hvem", "Enkel måte å ta kontakt på", "Hvem dere er", "Svar på de vanligste spørsmålene"],
      retail: ["Utvalget vist med gode bilder", "Åpningstider og hvor butikken er", "Nyheter og tilbud", "Kontakt og bestilling"],
    },
  },
  // Målte tall fra Google Lighthouse (se lighthouse i shared.ts).
  proof: {
    title: "Hvor rask er denne siden? Vi målte den.",
    lead: "Vi måler nettsidene vi lager med Google Lighthouse. Slik scorer siden du leser nå.",
    outOf: "av 100",
    labels: { performance: "Hastighet", accessibility: "Tilgjengelighet", bestPractices: "Beste praksis", seo: "SEO" },
    note: `Målt på mobil ${lighthouse.measured.split("-").reverse().join(".")}.`,
  },
  // Scroll-fortellingen på forsiden: et Google-søk som spilles av mens man scroller.
  story: {
    label: "Slik velger kundene",
    query: "frisør i nærheten",
    searchLabel: "Søk",
    tabs: ["Alle", "Kart", "Bilder"],
    steps: [
      { kicker: "Klokka er 20:14", text: "En kunde trenger en frisør og søker på telefonen." },
      { kicker: "Tre sekunder senere", text: "Hun ser på de første treffene og velger blant dem." },
      { kicker: "Bedriften din", text: "Du har ingen nettside, så du dukker ikke opp." },
      { kicker: "Med en nettside", text: "Nå dukker du opp i søket, og hun ringer deg." },
    ],
    results: [
      { name: "Salong Lykke", url: "salonglykke.no", text: "Frisør i sentrum · Åpent nå · Bestill time på nett" },
      { name: "Klipp & Co", url: "klippogco.no", text: "Dame- og herreklipp · Bestill time på nett" },
      { name: "Hårstudio Nord", url: "harstudionord.no", text: "Farge, striper og styling · Åpent til 21" },
    ],
    you: { name: "Din bedrift", missing: "Ingen nettside funnet", url: "dinbedrift.no", text: "Din frisørsalong · Åpent nå · Bestill time på nett" },
    fictional: "Eksempel med oppdiktede bedrifter",
  },

  statement: "Når noen trenger det du tilbyr, søker de først. Det de finner der, avgjør hvem de ringer.",
  /** Slagordet, vist under utsagnet på forsiden. */
  slogan: brand.slogan.no,

  // Når besøkende har bygget en skisse øverst på forsiden (se src/lib/sketch.ts).
  personal: {
    priceTitle: "Hva nettsiden til {navn} koster",
    ctaTitle: "Få et gratis utkast av nettsiden til {navn}",
    progressLead: "Du har allerede tatt første steg.",
    progressSteps: ["Skisse", "Gratis utkast", "Live"],
  },

  numbers: {
    title: "Hva det koster",
    items: [
      { value: 0, prefix: m.prefix, suffix: m.suffix, label: "for å lage nettsiden" },
      { value: m.websiteAmount, prefix: m.prefix, suffix: m.suffix, label: "når den går live" },
      { value: m.hostingAmount, prefix: m.prefix, suffix: `${m.suffix}${m.perMonthSuffix}`, label: "for drift og små endringer" },
    ],
    note: `Ingen binding. Du eier nettsiden. ${m.vat} ${domainNote}`,
    link: "Se hva som er inkludert",
  },

  // -------------------------------------------------------------------------
  // Eksempler (demo-galleri)
  // -------------------------------------------------------------------------
  demos: {
    title: "Eksempler på nettsider",
    homeTitle: "Finn bransjen din blant 30 eksempler",
    homeLead: "Bedriftene er oppdiktet. Din nettside lages fra bunnen av.",
    lead: "Velg en bransje. Bedriftene er oppdiktet, og din nettside lages fra bunnen av.",
    all: "Alle",
    open: "Åpne i full størrelse",
    choose: "Velg bransje",
    showing: "Viser eksempel for",
    fictional: "Eksempel, oppdiktet bedrift",
    /** Merket i nettleserlinja over hver forhåndsvisning. */
    badge: "Eksempel",
    allExamples: "Se alle eksempler",
    random: "Vis meg et tilfeldig eksempel",
    bannerText: `Dette er et eksempel laget av ${brand.name}. Bedriften er oppdiktet.`,
    bannerCta: "Vil du ha en slik nettside?",
    backToExamples: "← Alle eksempler",
    count: "bransjer",
  },

  // -------------------------------------------------------------------------
  // Andre byråer mot oss
  // -------------------------------------------------------------------------
  agencies: {
    title: "Forskjellen fra et vanlig byrå",
    others: {
      label: "",
      title: "Vanlig byrå",
      items: [
        "Titusenvis av kroner i forskudd før du ser noe",
        "Uker med venting",
        "Du betaler før du vet om det blir bra",
        "Bindingstid og lange kontrakter",
        "Byrået eier ofte nettsiden din",
      ],
    },
    us: {
      label: "",
      title: `${brand.name}`,
      items: [
        `${m.zero} i oppstart`,
        `Første utkast, vanligvis innen ${draftDays} virkedager`,
        "Du ser resultatet før du betaler",
        "Ingen binding og ingen skjulte gebyrer",
        "Du eier nettside, domene og innhold",
      ],
    },
    note: `Vi lager nettsiden gratis. Du betaler ${m.website} først når den går live, og deretter ${m.perMonth} for drift. ${m.vat}`,
    cta: "Få et gratis utkast",
  },

  // -------------------------------------------------------------------------
  // Hvorfor nettside
  // -------------------------------------------------------------------------
  why: {
    eyebrow: "Hvorfor nettside",
    title: "Hvorfor bedriften din trenger en nettside",
    lead: "Folk sjekker bedrifter på nett før de handler. Står du ikke der, velger de noen som gjør det.",
    reasonsHeading: "Fire grunner",
    items: [
      {
        title: "Kundene søker før de ringer",
        text: "Når noen trenger det du tilbyr, begynner de på Google. Uten en nettside er det konkurrentene dine som blir funnet.",
      },
      {
        title: "Et seriøst førsteinntrykk",
        text: "En ryddig nettside viser at bedriften er seriøs. Et dårlig førsteinntrykk koster deg kunder du aldri får høre om.",
      },
      {
        title: "Svar også når du har stengt",
        text: "Nettsiden svarer på de vanlige spørsmålene og tar imot henvendelser når du er opptatt eller har stengt.",
      },
      {
        title: "Du bestemmer selv",
        text: "Facebook og Instagram eies av andre, og algoritmen bestemmer hvem som ser deg. På din egen nettside er det du som bestemmer.",
      },
    ],
  },

  comparison: {
    title: "Uten og med nettside",
    without: {
      title: "Uten nettside",
      items: [
        "Kundene finner konkurrenten din på Google",
        "Du virker mindre seriøs enn du er",
        "Informasjonen er spredt og vanskelig å finne",
        "Du går glipp av henvendelser utenfor arbeidstid",
      ],
    },
    with: {
      title: `Med nettside fra ${brand.name}`,
      items: [
        "Du dukker opp når kundene søker",
        "Et ryddig førsteinntrykk",
        "Tjenester, priser og kontaktinfo samlet ett sted",
        "Henvendelser også når du har stengt",
      ],
    },
    cta: "Få et gratis utkast",
  },

  // -------------------------------------------------------------------------
  // Tjenester
  // -------------------------------------------------------------------------
  services: {
    title: "Dette gjør vi",
    lead: "Vi lager nettsiden og holder den i gang etterpå. Du har én leverandør å forholde deg til.",
    listLabel: "Tjenestene våre",
    items: [
      {
        title: "Design",
        text: "Et design som passer bedriften din. Besøkende skal raskt se hva du tilbyr og hvordan de tar kontakt.",
        includes: ["Design i dine farger og din stil", "Tydelig struktur og navigasjon", "Tilpasset mobil, nettbrett og PC"],
      },
      {
        title: "Utvikling",
        text: "Sidene lastes raskt og fungerer like godt på mobil som på PC.",
        includes: ["Rask innlasting", "Kontaktskjema", "Opplæring i å oppdatere innhold"],
      },
      {
        title: "Synlighet i søk",
        text: "Teknisk oppsett som gjør at Google forstår siden din, så du kan bli funnet når folk søker etter det du tilbyr.",
        includes: ["Riktig struktur og metadata", "Bilde og tekst når siden deles", "Grunnleggende søkemotoroptimalisering"],
      },
      {
        title: "Drift",
        text: "Vi holder nettsiden oppe og oppdatert, og gjør små endringer i tekst og bilder, inntil 1 time per måned. Større jobber prises separat. Nettsiden er fortsatt din.",
        includes: ["Hosting og drift", "Sikkerhetsoppdateringer", "Små endringer, inntil 1 time per måned"],
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Prosess
  // -------------------------------------------------------------------------
  process: {
    title: "Fra første samtale til ferdig nettside",
    lead: "Fire steg. Du vet hele tiden hva som kommer, og hva det koster.",
    listLabel: "Stegene",
    steps: [
      {
        title: "Samtale",
        text: "Vi starter med en prat om bedriften din og hva nettsiden skal gjøre for deg.",
        you: "Forteller om bedriften og hva du trenger.",
        we: "Stiller spørsmål og sier hva vi ville gjort.",
      },
      {
        title: "Gratis utkast",
        text: `Du får et første utkast til nettsiden, vanligvis innen ${draftDays} virkedager. Det er gratis og forplikter deg ikke til noe.`,
        you: "Ser på utkastet og sier hva du vil endre.",
        we: "Lager utkastet og justerer til du er fornøyd.",
      },
      {
        title: "Design og utvikling",
        text: "Vi lager design og bygger siden. Du får se underveis og gi tilbakemeldinger før vi går videre.",
        you: "Sender tekst, logo og bilder, og gir tilbakemeldinger.",
        we: "Designer, bygger og tester på mobil og PC.",
      },
      {
        title: "Lansering",
        text: "Er du fornøyd, publiserer vi nettsiden. Først da betaler du. Vi viser deg hvordan du oppdaterer den.",
        you: "Deler nettsiden med kundene dine.",
        we: "Publiserer, lærer deg opp og holder siden oppdatert.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Priser
  // -------------------------------------------------------------------------
  pricing: {
    title: "Hva det koster",
    domainNote,
    lead: `Vi lager nettsiden gratis. Er du fornøyd, betaler du ${m.website} når den går live, og deretter ${m.perMonth} for drift og vedlikehold. Ingen binding. ${m.vat}`,
    packagesHeading: "Pakken",
    note: "Er du ikke fornøyd, betaler du ingenting. Ønsker du noe helt nytt, som en nettbutikk, får du et eget tilbud med fast pris først. Vi selger bare til bedrifter med org.nr.",
    faqTitle: "Spørsmål om pris",
    bundle: {
      name: "Nettside + drift",
      badge: "Drift inkludert",
      description:
        "Vi lager nettsiden gratis og tar oss av driften etterpå.",
      steps: [
        { price: "0", label: "for å lage nettsiden", note: "Du ser resultatet før du betaler" },
        { price: m.websiteNumber, label: "når nettsiden går live", note: "Engangsbeløp, bare hvis du er fornøyd" },
        { price: m.hostingNumber, label: "per måned", note: "Drift og vedlikehold · ingen binding" },
      ],
      guarantee: {
        title: "Du eier nettsiden",
        text: "Sier du opp, får du domenet, tekstene, bildene og en kopi av den ferdige siden. Vi overleverer gratis innen 14 dager.",
      },
      featuresTitle: "Dette er inkludert",
      // Tre grupper à fire, så listen er lett å skumme (Millers lov).
      featureGroups: [
        {
          title: "Nettsiden",
          items: [`Første utkast, vanligvis innen ${draftDays} virkedager`, "Design laget for deg, i dine farger", "Tilpasset mobil, nettbrett og PC", "Kontaktskjema"],
        },
        {
          title: "Drift og trygghet",
          items: ["Grunnleggende søkemotoroptimalisering", "Hosting og drift", "Sikkerhetsoppdateringer", "Små endringer, inntil 1 time per måned"],
        },
        {
          title: "Deg og oss",
          items: ["Opplæring i å oppdatere innhold", "Fast kontaktperson", "Du eier nettside, domene og innhold", "Ingen binding, si opp når du vil"],
        },
      ],
      cta: "Få et gratis utkast",
    },
    faq: [
      {
        q: "Hva koster det?",
        a: `Det koster ${m.zero} å få laget nettsiden. Er du fornøyd og vil ha den ut live, betaler du ${m.website} én gang, og deretter ${m.perMonth} for drift og vedlikehold. Ingen binding. ${m.vat}`,
      },
      {
        q: `Hva får jeg for ${m.perMonth}?`,
        a: "Hosting, sikkerhetsoppdateringer og små endringer i tekst og bilder, inntil 1 time per måned. Du sier fra, så fikser vi det. Større jobber prises separat.",
      },
      {
        q: "Hva om jeg ikke blir fornøyd?",
        a: "Da betaler du ingenting. Du er ikke forpliktet til noe før du selv velger å legge nettsiden ut live.",
      },
      {
        q: "Hvem eier nettsiden?",
        a: "Du. Nettsiden, domenet og innholdet er ditt. Vi drifter den for deg, men eierskapet blir hos deg, også hvis du en dag vil bytte leverandør.",
      },
      {
        q: "Kommer det noe i tillegg?",
        a: `Ikke til oss: ${m.website} når siden går live og ${m.perMonth}, og det er alt. ${domainNote} Ønsker du noe helt nytt, som en nettbutikk, får du et eget tilbud med fast pris først, og du bestemmer selv om du vil ha det. ${m.vat}`,
      },
      {
        q: "Kan jeg si opp?",
        a: "Ja, når du vil. Det er ingen binding på den månedlige prisen. Sier du opp, får du med deg domenet, tekstene, bildene og en kopi av den ferdige siden, som du kan bruke videre. Vi overleverer den gratis innen 14 dager.",
      },
    ],
  },

  // -------------------------------------------------------------------------
  // Om
  // -------------------------------------------------------------------------
  // Om oss. «[fyll inn: …]» er tomrom bare Senay kan fylle ut. De vises tydelig på siden
  // (src/components/Fill.tsx), og scripts/check-blanks.mjs stopper lanseringen til de er borte.
  // `paragraphs` er også chatsvaret, og der skal det aldri stå tomrom.
  about: {
    title: `Om ${brand.name}`,
    sectionLabel: "Hvem vi er",
    kicker: `Om ${brand.name}`,
    heading: "Jeg lager nettsider som gjør det lett å velge deg.",
    lead: `${brand.name} er et lite byrå med én person bak: meg, Senay. Jeg designer og bygger hver nettside selv, og det er meg du snakker med hele veien.`,
    portraitAlt: `Senay, som driver ${brand.name}`,
    portraitCaption: `Designer og eier av ${brand.name}`,
    purpose: {
      kicker: `Hvorfor ${brand.name} finnes`,
      title: "Nettsiden er inngangsdøra til bedriften din.",
      paragraphs: [
        "Før noen ringer, bestiller eller kommer innom, har de som regel sett nettsiden din. Den er det første inntrykket, og den bør være like ordentlig som bedriften.",
        `Derfor heter det ${brand.name}. Jobben min er å lage den døra: en rask og tydelig nettside som får folk til å ta kontakt, til en pris du vet på forhånd og uten binding.`,
      ],
    },
    story: {
      kicker: "Hvem står bak",
      title: "Hei, jeg heter Senay.",
      paragraphs: [
        `Jeg startet ${brand.name} fordi [fyll inn: hvorfor du startet, for eksempel noe du så hos bedrifter rundt deg].`,
        "[fyll inn: bakgrunnen din, for eksempel utdanning, jobb eller hvordan du lærte å lage nettsider.]",
        "Jeg designer og bygger hver nettside selv, fra den første skissen til siden er live. Sender du en melding, er det jeg som svarer.",
      ],
      signature: "Senay",
    },
    factsTitle: "Kort fortalt",
    facts: [
      { label: "Base", value: "[fyll inn: by eller sted]" },
      { label: "Bakgrunn", value: "[fyll inn: kort, for eksempel utdanning eller yrke]" },
      { label: "Startet", value: "[fyll inn: år]" },
      { label: "Leverer", value: `Til bedrifter ${brand.area.no}` },
    ],
    emailLabel: "E-post",
    paragraphs: [
      `${brand.name} lager nettsider for bedrifter ${brand.area.no}. En god nettside laster raskt og sier tydelig hva du tilbyr. Mer trenger den sjelden.`,
      `Senay, som eier ${brand.name}, designer og bygger hver nettside selv. Når du jobber med oss, er det Senay du snakker med. Spør du om noe, får du svar fra den som faktisk gjør jobben.`,
    ],
    valuesHeading: "Slik jobber vi",
    values: [
      { title: "Én kontaktperson", text: "Du snakker med den samme personen fra første samtale til lansering, og etterpå." },
      { title: "Kjent pris", text: `${m.zero} for å lage nettsiden, ingen binding og ingen skjulte gebyrer. ${domainNote}` },
      { title: "Målt kvalitet", text: "Vi måler hastighet og tilgjengelighet på alt vi lager, før det går live." },
    ],
  },

  // -------------------------------------------------------------------------
  // Spørsmål (generelle)
  // -------------------------------------------------------------------------
  faqGeneral: [
    {
      q: "Holder det ikke med Facebook eller Instagram?",
      a: "Sosiale medier er fint ved siden av. Men du eier ikke profilen, og algoritmen bestemmer hvem som ser innleggene dine. Mange søker på Google, ikke på Facebook, og der er det nettsiden din de finner.",
    },
    {
      q: "Jeg er ikke teknisk. Klarer jeg dette?",
      a: "Ja. Vi tar oss av det tekniske. Vil du endre noe, gjør vi det for deg. Det er inkludert i driften. Du kan også få opplæring og gjøre det selv.",
    },
    {
      q: "Hva trenger dere fra meg?",
      a: "Litt om bedriften din, hva du tilbyr, og logo og bilder hvis du har det. Resten finner vi ut av sammen i den første samtalen.",
    },
    {
      q: "Hvordan kommer vi i gang?",
      a: `Send en melding via kontaktsiden eller på e-post. Vi tar en prat, og vanligvis innen ${draftDays} virkedager får du et gratis utkast.`,
    },
  ],

  // -------------------------------------------------------------------------
  // Kontakt
  // -------------------------------------------------------------------------
  contact: {
    title: "Ta kontakt",
    lead: "Fortell kort om bedriften din og hva du trenger, så tar vi kontakt.",
    emailDirect: "Du kan også sende e-post direkte til",
    nextHeading: "Hva skjer videre?",
    nextSteps: [
      { title: "Du sender en melding", text: "Via skjemaet eller på e-post. Et par setninger holder." },
      { title: "Vi tar kontakt", text: "Vi tar en prat om hva du trenger. Den forplikter deg ikke til noe." },
      { title: "Du får et gratis utkast", text: `Vanligvis innen ${draftDays} virkedager. Du betaler ingenting før du vil ha siden live.` },
    ],
    form: {
      company: "Bedrift",
      contact: "E-post eller telefon",
      name: "Navn",
      optional: "(valgfritt)",
      message: "Hva trenger du hjelp med?",
      submit: "Få et gratis utkast",
      sending: "Sender …",
      contactInvalid: "Skriv en e-postadresse (navn@firma.no) eller et telefonnummer med minst 8 sifre.",
      // Takk-panelet når meldingen er sendt (ContactForm): {navn} er fornavnet fra skjemaet.
      thanks: "Takk!",
      thanksName: "Takk, {navn}!",
      thanksLabel: "Dette skjer nå",
      thanksSteps: [
        "Senay tar vanligvis kontakt innen 1 virkedag",
        `Gratis utkast, vanligvis innen ${draftDays} virkedager`,
        "Du bestemmer selv om siden skal gå live",
      ],
      sentMailto: "E-postprogrammet ditt åpnes med meldingen ferdig skrevet. Den er ikke sendt før du trykker Send der.",
      error: "Noe gikk galt, og meldingen ble ikke sendt. Prøv igjen, eller send en e-post.",
      fallback: "Du kan også sende meldingen direkte til",
      copy: "Kopier e-postadressen",
      copied: "Kopiert!",
      subject: "Henvendelse fra nettsiden",
      bodyCompany: "Bedrift",
      bodyContact: "E-post eller telefon",
      bodyName: "Navn",
      bodyMessage: "Melding",
    },
  },

  cta: {
    title: "Få et gratis utkast av nettsiden din",
    lead: `${m.zero} for å lage den. ${m.website} når den går live, og ${m.perMonth} for drift. Ingen binding. ${m.vat}`,
    primary: "Få et gratis utkast",
    secondary: "Se hva som er inkludert",
  },

  // -------------------------------------------------------------------------
  // Chat-assistent
  // -------------------------------------------------------------------------
  chat: {
    open: "Spør oss",
    openLabel: `Åpne chat med ${brand.name}s assistent`,
    close: "Lukk chat",
    title: "Spør om nettsider",
    subtitle: "Assistent · svarer med en gang",
    welcome:
      `Hei! Jeg er assistenten til ${brand.name}. Spør om pris, domene, Google eller design, så svarer jeg med en gang.`,
    suggestions: ["Hva koster en nettside?", "Hvordan blir jeg synlig på Google?", "Trenger jeg eget domene?"],
    placeholder: "Skriv spørsmålet ditt …",
    send: "Send",
    inputLabel: "Spørsmålet ditt",
    suggestionsLabel: "Forslag til spørsmål",
    thinking: "Skriver …",
    disclaimer: "Automatiske svar. For et konkret tilbud, ta kontakt.",
    contact: "Snakk med et menneske",
    assistantLabel: "Assistent",
    youLabel: "Du",
  },

  // -------------------------------------------------------------------------
  // Personvern. TODO: Les gjennom og tilpass før lansering.
  // -------------------------------------------------------------------------
  privacy: {
    title: "Slik behandler vi opplysningene dine",
    sections: [
      {
        title: "Hvem er ansvarlig",
        text: `${brand.name} er ansvarlig for behandlingen av personopplysninger på denne nettsiden. Du når oss på e-postadressen nederst på siden.`,
      },
      {
        title: "Hva vi samler inn",
        text: "Når du tar kontakt, får vi bedriftsnavnet, e-postadressen eller telefonnummeret ditt, eventuelt navnet ditt og meldingen du skriver. Vi bruker opplysningene bare til å svare på henvendelsen og følge opp et eventuelt oppdrag.",
      },
      {
        title: "Hvordan skjemaet fungerer",
        text: "Meldingen fra kontaktskjemaet kommer til oss på e-post via tjenesten Formspree, eller via ditt eget e-postprogram. Nettsiden lagrer den ikke.",
      },
      {
        title: "Chat-assistenten",
        text: "Chat-assistenten gir automatiske svar og kjører bare i nettleseren din. Det du skriver, sendes ikke til oss eller andre og lagres ikke. Samtalen forsvinner når du lukker eller laster inn siden på nytt.",
      },
      {
        title: "Informasjonskapsler",
        text: "Nettsiden bruker ikke informasjonskapsler (cookies) til sporing eller annonser.",
      },
      {
        title: "Hvor lenge vi lagrer",
        text: "Vi beholder e-poster så lenge det er nødvendig for å svare deg og følge opp et eventuelt oppdrag, og sletter dem når de ikke lenger trengs.",
      },
      {
        title: "Dine rettigheter",
        text: "Du kan be om innsyn i, retting av eller sletting av opplysningene vi har om deg. Mener du at vi behandler opplysningene dine i strid med regelverket, kan du klage til Datatilsynet eller til datatilsynet i landet der du bor.",
      },
      {
        title: "Navnet i forhåndsvisningen",
        text: "Skriver du bedriftsnavnet i forhåndsvisningen på forsiden, lagres det bare i nettleseren din til du lukker fanen, så vi kan vise det igjen lenger ned og fylle ut kontaktskjemaet. Det sendes ikke til oss.",
      },
    ],
  },

  notFound: {
    title: "Siden finnes ikke",
    text: "Lenken kan være feil, eller siden er flyttet.",
    back: "Til forsiden",
  },
};

export type Content = typeof no;
