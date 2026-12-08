// Dansk indhold. Samme opbygning som no.ts (typen Content).
// TODO: læses igennem af en person med dansk som modersmål før lancering.
// Priserne kommer fra priceTable i shared.ts. Indtil ejeren har fastsat priser i danske kroner,
// vises de norske priser, tydeligt mærket «NOK».

import type { Content } from "./no";
import { brand, draftDays, formatDate, lighthouse, money } from "./shared";

const m = money("da");
/** Ved prisene: kunden kjøper og betaler domenet selv, og Frontdor setter det opp gratis (Senays beslutning 08.12.2026). */
const domainNote = "Domænet køber og betaler du selv, og vi sætter det op gratis.";

export const da: Content = {
  site: {
    tagline: brand.tagline.da,
    description:
      `${brand.name} laver hurtige hjemmesider til virksomheder i hele Norden. Vi laver hjemmesiden gratis. Er du tilfreds, betaler du ${m.website}, når den går live, og ${m.perMonth} for drift. Ingen binding.`,
    locale: "da_DK",
  },

  nav: {
    home: "Forside",
    why: "Hvorfor hjemmeside",
    demos: "Eksempler",
    services: "Ydelser",
    process: "Forløb",
    pricing: "Priser",
    about: "Om os",
    contact: "Kontakt",
    privacy: "Privatliv",
  },

  ui: {
    skipToContent: "Spring til indhold",
    homeLabel: `${brand.name}, til forsiden`,
    mainMenu: "Hovedmenu",
    mobileMenu: "Mobilmenu",
    openMenu: "Åbn menu",
    closeMenu: "Luk menu",
    requestQuote: "Få et gratis udkast",
    requestQuoteShort: "Gratis udkast",
    language: "Sprog",
    chooseLanguage: "Vælg sprog",
    readMore: "Læs mere",
    getInTouch: "Kontakt os",
    footerPages: "Sider",
    footerContact: "Kontakt",
    sendInquiry: "Send en henvendelse →",
    footerMenu: "Bundmenu",
    orgNr: "Org.nr.",
    sellerHeading: "Virksomhedsoplysninger",
    startHere: "Start her",
    youGet: "Du får",
    you: "Du",
    we: "Vi",
    step: "Trin",
    included: "Inkluderet",
    notIncluded: "Ikke inkluderet",
    whatsIncluded: "Det er inkluderet",
    downside: "Ulempe",
    upside: "Fordel",
    questions: "Spørgsmål",
    whatYouWonder: "Ofte stillede spørgsmål",
  },

  meta: {
    // TODO: dansk titel er en oversættelse, ikke bekræftet af ejeren.
    home: { title: `${brand.name} – hjemmesider til virksomheder i hele Norden`, description: "" },
    why: {
      title: "Hvorfor hjemmeside",
      description: "Kunderne søger, før de ringer. Med en hjemmeside dukker din virksomhed op, når de leder.",
    },
    demos: {
      title: "Eksempler",
      description: "Eksempler på hjemmesider til 30 brancher, fra frisør og café til elektriker og tømrer.",
    },
    services: {
      title: "Ydelser",
      description: "Design, udvikling, synlighed i søgninger og drift af hjemmesiden, fra én leverandør.",
    },
    process: {
      title: "Forløb",
      description: "Fire trin fra den første samtale til en færdig hjemmeside. Du kender prisen, før vi går i gang.",
    },
    pricing: {
      title: "Priser",
      description: `Én pakke: ${m.zero} for at lave hjemmesiden, ${m.website}, når den går live, og ${m.perMonth} for drift og vedligeholdelse. Ingen binding.`,
    },
    about: {
      title: "Om os",
      description: `${brand.name} laver hurtige hjemmesider til virksomheder i hele Norden. Du har den samme kontaktperson hele vejen.`,
    },
    contact: {
      title: "Kontakt",
      description: "Fortæl kort om din virksomhed, så kontakter vi dig om en ny hjemmeside.",
    },
    privacy: { title: "Privatliv", description: `Sådan behandler ${brand.name} personoplysninger.` },
  },

  hero: {
    title: brand.tagline.da,
    question: "Kunderne googler dig. Hvad finder de?",
    lead: "Skriv navnet på din virksomhed, og se, hvordan hjemmesiden kan blive.",
    primaryCta: "Få et gratis udkast",
    secondaryCta: "Se, hvordan det virker",
    scrollHint: "Rul ned",
    reassurance: `${m.zero} for udkastet · Som regel klar inden for ${draftDays} arbejdsdage · Ingen binding`,
  },
  builder: {
    nameLabel: "Virksomhedens navn",
    namePlaceholder: "Navnet på din virksomhed",
    industryLabel: "Branche",
    build: "Byg min hjemmeside",
    fallbackName: "Din virksomhed",
    hint: "Hjemmesiden opdateres, mens du skriver.",
    steps: ["Design", "Tekst", "Mobil", "Færdig"],
    srPreview: "Forhåndsvisning af hjemmesiden for {navn}.",
    doneTitle: "Det her er en hurtig skitse.",
    doneText: `Den rigtige hjemmeside laver vi gratis, som regel inden for ${draftDays} arbejdsdage.`,
    doneCta: "Få dette som gratis udkast",
    contactMessage: "Jeg vil gerne have en hjemmeside som skitsen, til {bransje}.",
  },
  industry: {
    eyebrow: "Hjemmeside til {bransje}",
    title: "Hjemmeside til {bransje}",
    lead: `Vi laver hjemmesiden gratis. Du får som regel et udkast inden for ${draftDays} arbejdsdage og betaler kun, hvis du vil have den live: ${m.website} ved lancering og ${m.perMonth} for drift. Ingen binding. ${m.vat}`,
    metaDescription: `Hjemmeside til {bransje}: gratis udkast, som regel inden for ${draftDays} arbejdsdage, ${m.website} ved lancering og ${m.perMonth}. Ingen binding, og du ejer siden.`,
    primaryCta: "Få et gratis udkast",
    needsTitle: "Det bør din hjemmeside have",
    needsLead: "Det er det, kunderne leder efter, når de finder dig på Google. Vi bygger det ind fra start.",
    exampleTitle: "Sådan kan den se ud",
    exampleNote: "Virksomheden i eksemplet er opdigtet. Din hjemmeside laves fra bunden.",
    openExample: "Åbn eksemplet i fuld størrelse",
    pricingTitle: "Hvad det koster",
    otherTitle: "Andre brancher",
    footerTitle: "Brancher",
    allIndustries: "Alle brancher",
    needs: {
      beauty: ["Online booking, døgnet rundt", "Behandlinger og priser samlet", "Billeder, der viser stemningen", "Åbningstider og rutevejledning"],
      health: ["Tidsbestilling eller nem kontakt", "Hvad I behandler, forklaret enkelt", "Hvem der arbejder der", "Adresse, parkering og åbningstider"],
      food: ["Et menukort med priser, der er let at læse", "Åbningstider og hvor I ligger", "Bordbestilling eller bestilling", "Billeder af maden og stedet"],
      trades: ["Dine ydelser kort forklaret", "En formular til at bede om et tilbud", "Billeder fra opgaver, I har lavet", "Hvilke områder I dækker"],
      services: ["Hvad I tilbyder, og til hvem", "En nem måde at tage kontakt på", "Hvem I er", "Svar på de mest almindelige spørgsmål"],
      retail: ["Sortimentet vist med gode billeder", "Åbningstider og hvor butikken ligger", "Nyheder og tilbud", "Kontakt og bestilling"],
    },
  },
  proof: {
    title: "Hvor hurtig er denne side? Vi målte den.",
    lead: "Vi måler de hjemmesider, vi laver, med Google Lighthouse. Sådan scorer den side, du læser nu.",
    outOf: "af 100",
    labels: { performance: "Hastighed", accessibility: "Tilgængelighed", bestPractices: "Bedste praksis", seo: "SEO" },
    note: `Målt på mobil den ${formatDate("da", lighthouse.measured)}.`,
  },
  story: {
    label: "Sådan vælger kunderne",
    query: "frisør i nærheden",
    searchLabel: "Søg",
    tabs: ["Alle", "Kort", "Billeder"],
    steps: [
      { kicker: "Klokken er 20.14", text: "En kunde har brug for en frisør og søger på telefonen." },
      { kicker: "Tre sekunder senere", text: "Hun kigger på de første resultater og vælger blandt dem." },
      { kicker: "Din virksomhed", text: "Du har ingen hjemmeside, så du dukker ikke op." },
      { kicker: "Med en hjemmeside", text: "Nu dukker du op i søgningen, og hun ringer til dig." },
    ],
    results: [
      { name: "Salon Lykke", url: "salonlykke.dk", text: "Frisør i centrum · Åbent nu · Book tid online" },
      { name: "Klip & Co", url: "klipogco.dk", text: "Dame- og herreklip · Book tid online" },
      { name: "Hårstudio Nord", url: "haarstudionord.dk", text: "Farve, striber og styling · Åbent til 21" },
    ],
    you: { name: "Din virksomhed", missing: "Ingen hjemmeside fundet", url: "dinvirksomhed.dk", text: "Din frisørsalon · Åbent nu · Book tid online" },
    fictional: "Eksempel med opdigtede virksomheder",
  },

  statement: "Når nogen har brug for det, du tilbyder, søger de først. Det, de finder der, afgør, hvem de ringer til.",
  // TODO: dansk slogan er ikke fastlagt (se brand.ts). Vises ikke, før det findes.
  slogan: brand.slogan.da,

  personal: {
    priceTitle: "Hvad hjemmesiden til {navn} koster",
    ctaTitle: "Få et gratis udkast af hjemmesiden til {navn}",
    progressLead: "Du har allerede taget det første skridt.",
    progressSteps: ["Skitse", "Gratis udkast", "Live"],
  },

  numbers: {
    title: "Hvad det koster",
    items: [
      { value: 0, prefix: m.prefix, suffix: m.suffix, label: "for at lave hjemmesiden" },
      { value: m.websiteAmount, prefix: m.prefix, suffix: m.suffix, label: "når den går live" },
      { value: m.hostingAmount, prefix: m.prefix, suffix: `${m.suffix}${m.perMonthSuffix}`, label: "for drift og små ændringer" },
    ],
    note: `Ingen binding. Du ejer hjemmesiden. ${m.vat} ${domainNote}`,
    link: "Se, hvad der er inkluderet",
  },

  demos: {
    title: "Eksempler på hjemmesider",
    homeTitle: "Find din branche blandt 30 eksempler",
    homeLead: "Virksomhederne er opdigtede. Din hjemmeside laves fra bunden.",
    lead: "Vælg en branche. Virksomhederne er opdigtede, og din hjemmeside laves fra bunden.",
    all: "Alle",
    open: "Åbn i fuld størrelse",
    choose: "Vælg branche",
    showing: "Viser eksempel for",
    fictional: "Eksempel, opdigtet virksomhed",
    /** Merket i nettleserlinja over hver forhåndsvisning. */
    badge: "Eksempel",
    allExamples: "Se alle eksempler",
    random: "Vis mig et tilfældigt eksempel",
    bannerText: `Dette er et eksempel lavet af ${brand.name}. Virksomheden er opdigtet.`,
    bannerCta: "Vil du have en hjemmeside som denne?",
    backToExamples: "← Alle eksempler",
    count: "brancher",
  },

  agencies: {
    title: "Forskellen fra et almindeligt webbureau",
    others: {
      label: "",
      title: "Almindeligt webbureau",
      items: [
        "Titusindvis af kroner forud, før du ser noget",
        "Ugers ventetid",
        "Du betaler, før du ved, om det bliver godt",
        "Binding og lange kontrakter",
        "Bureauet ejer ofte din hjemmeside",
      ],
    },
    us: {
      label: "",
      title: `${brand.name}`,
      items: [
        `${m.zero} i opstart`,
        `Første udkast, som regel inden for ${draftDays} arbejdsdage`,
        "Du ser resultatet, før du betaler",
        "Ingen binding og ingen skjulte gebyrer",
        "Du ejer hjemmeside, domæne og indhold",
      ],
    },
    note: `Vi laver hjemmesiden gratis. Du betaler først ${m.website}, når den går live, og derefter ${m.perMonth} for drift. ${m.vat}`,
    cta: "Få et gratis udkast",
  },

  why: {
    eyebrow: "Hvorfor hjemmeside",
    title: "Hvorfor din virksomhed har brug for en hjemmeside",
    lead: "Folk tjekker virksomheder online, før de handler. Er du der ikke, vælger de en, der er.",
    reasonsHeading: "Fire grunde",
    items: [
      {
        title: "Kunderne søger, før de ringer",
        text: "Når nogen har brug for det, du tilbyder, starter de på Google. Uden en hjemmeside er det dine konkurrenter, der bliver fundet.",
      },
      {
        title: "Et seriøst førstehåndsindtryk",
        text: "En pæn og overskuelig hjemmeside viser, at virksomheden er seriøs. Et dårligt førstehåndsindtryk koster dig kunder, du aldrig hører om.",
      },
      {
        title: "Svar, også når du har lukket",
        text: "Hjemmesiden svarer på de almindelige spørgsmål og tager imod henvendelser, når du har travlt eller har lukket.",
      },
      {
        title: "Du bestemmer selv",
        text: "Facebook og Instagram ejes af andre, og algoritmen bestemmer, hvem der ser dig. På din egen hjemmeside er det dig, der bestemmer.",
      },
    ],
  },

  comparison: {
    title: "Uden og med hjemmeside",
    without: {
      title: "Uden hjemmeside",
      items: [
        "Kunderne finder din konkurrent på Google",
        "Du virker mindre seriøs, end du er",
        "Informationen er spredt og svær at finde",
        "Du går glip af henvendelser uden for åbningstiden",
      ],
    },
    with: {
      title: `Med en hjemmeside fra ${brand.name}`,
      items: [
        "Du dukker op, når kunderne søger",
        "Et pænt førstehåndsindtryk",
        "Ydelser, priser og kontaktoplysninger samlet ét sted",
        "Henvendelser, også når du har lukket",
      ],
    },
    cta: "Få et gratis udkast",
  },

  services: {
    title: "Det laver vi",
    lead: "Vi laver hjemmesiden og holder den kørende bagefter. Du har én leverandør at forholde dig til.",
    listLabel: "Vores ydelser",
    items: [
      {
        title: "Design",
        text: "Et design, der passer til din virksomhed. De besøgende skal hurtigt kunne se, hvad du tilbyder, og hvordan de kontakter dig.",
        includes: ["Design i dine farver og din stil", "Tydelig struktur og navigation", "Tilpasset mobil, tablet og computer"],
      },
      {
        title: "Udvikling",
        text: "Siderne indlæses hurtigt og virker lige så godt på mobilen som på computeren.",
        includes: ["Hurtig indlæsning", "Kontaktformular", "Oplæring i at opdatere indhold"],
      },
      {
        title: "Synlighed i søgninger",
        text: "Teknisk opsætning, der får Google til at forstå din side, så du kan blive fundet, når folk søger efter det, du tilbyder.",
        includes: ["Korrekt struktur og metadata", "Billede og tekst, når siden deles", "Grundlæggende søgemaskineoptimering"],
      },
      {
        title: "Drift",
        text: "Vi holder hjemmesiden oppe og opdateret og laver små ændringer i tekst og billeder, op til 1 time om måneden. Større opgaver prissættes separat. Hjemmesiden er stadig din.",
        includes: ["Hosting og drift", "Sikkerhedsopdateringer", "Små ændringer, op til 1 time om måneden"],
      },
    ],
  },

  process: {
    title: "Fra den første samtale til en færdig hjemmeside",
    lead: "Fire trin. Du ved hele tiden, hvad der kommer, og hvad det koster.",
    listLabel: "Trinene",
    steps: [
      {
        title: "Samtale",
        text: "Vi starter med en snak om din virksomhed, og hvad hjemmesiden skal gøre for dig.",
        you: "Fortæller om virksomheden, og hvad du har brug for.",
        we: "Stiller spørgsmål og fortæller, hvad vi ville gøre.",
      },
      {
        title: "Gratis udkast",
        text: `Du får et første udkast til hjemmesiden, som regel inden for ${draftDays} arbejdsdage. Det er gratis og forpligter dig ikke til noget.`,
        you: "Ser på udkastet og siger, hvad du vil ændre.",
        we: "Laver udkastet og justerer, til du er tilfreds.",
      },
      {
        title: "Design og udvikling",
        text: "Vi laver designet og bygger siden. Du ser den undervejs og giver feedback, før vi går videre.",
        you: "Sender tekst, logo og billeder og giver feedback.",
        we: "Designer, bygger og tester på mobil og computer.",
      },
      {
        title: "Lancering",
        text: "Er du tilfreds, offentliggør vi hjemmesiden. Først da betaler du. Vi viser dig, hvordan du opdaterer den.",
        you: "Deler hjemmesiden med dine kunder.",
        we: "Offentliggør, lærer dig op og holder siden opdateret.",
      },
    ],
  },

  pricing: {
    title: "Hvad det koster",
    domainNote,
    lead: `Vi laver hjemmesiden gratis. Er du tilfreds, betaler du ${m.website}, når den går live, og derefter ${m.hosting} om måneden for drift og vedligeholdelse. Ingen binding. ${m.vat}`,
    packagesHeading: "Pakken",
    note: "Er du ikke tilfreds, betaler du ingenting. Ønsker du noget helt nyt, som en webshop, får du først et separat tilbud til fast pris. Vi sælger kun til virksomheder med organisationsnummer.",
    faqTitle: "Spørgsmål om pris",
    bundle: {
      name: "Hjemmeside + drift",
      badge: "Drift inkluderet",
      description: "Vi laver hjemmesiden gratis og tager os af driften bagefter.",
      steps: [
        { price: "0", label: "for at lave hjemmesiden", note: "Du ser resultatet, før du betaler" },
        { price: m.websiteNumber, label: "når hjemmesiden går live", note: "Engangsbeløb, kun hvis du er tilfreds" },
        { price: m.hostingNumber, label: "om måneden", note: `Drift og vedligeholdelse · under ${m.perDay} om dagen` },
      ],
      guarantee: {
        title: "Du ejer hjemmesiden",
        text: "Hvis du opsiger, får du domænet, teksterne, billederne og en kopi af den færdige side. Vi overdrager den gratis inden for 14 dage.",
      },
      featuresTitle: "Det er inkluderet",
      featureGroups: [
        {
          title: "Hjemmesiden",
          items: [`Første udkast, som regel inden for ${draftDays} arbejdsdage`, "Design lavet til dig, i dine farver", "Tilpasset mobil, tablet og computer", "Kontaktformular"],
        },
        {
          title: "Drift og tryghed",
          items: ["Grundlæggende søgemaskineoptimering", "Hosting og drift", "Sikkerhedsopdateringer", "Små ændringer, op til 1 time om måneden"],
        },
        {
          title: "Dig og os",
          items: ["Oplæring i at opdatere indhold", "Fast kontaktperson", "Du ejer hjemmeside, domæne og indhold", "Ingen binding, opsig, når du vil"],
        },
      ],
      cta: "Få et gratis udkast",
    },
    faq: [
      {
        q: "Hvad koster det?",
        a: `Det koster ${m.zero} at få lavet hjemmesiden. Er du tilfreds og vil have den live, betaler du ${m.website} én gang og derefter ${m.hosting} om måneden for drift og vedligeholdelse. Ingen binding. ${m.vat}`,
      },
      {
        q: `Hvad får jeg for ${m.hosting} om måneden?`,
        a: "Hosting, sikkerhedsopdateringer og små ændringer i tekst og billeder, op til 1 time om måneden. Du siger til, så ordner vi det. Større opgaver prissættes separat.",
      },
      {
        q: "Hvad hvis jeg ikke bliver tilfreds?",
        a: "Så betaler du ingenting. Du er ikke forpligtet til noget, før du selv vælger at sætte hjemmesiden live.",
      },
      {
        q: "Hvem ejer hjemmesiden?",
        a: "Det gør du. Hjemmesiden, domænet og indholdet er dit. Vi driver den for dig, men ejerskabet bliver hos dig, også hvis du en dag vil skifte leverandør.",
      },
      {
        q: "Kommer der noget oveni?",
        a: `Ikke til os: ${m.website}, når siden går live, og ${m.hosting} om måneden, og det er det hele. ${domainNote} Ønsker du noget helt nyt, som en webshop, får du først et separat tilbud til fast pris, og du bestemmer selv, om du vil have det. ${m.vat}`,
      },
      {
        q: "Kan jeg opsige?",
        a: "Ja, når du vil. Der er ingen binding på månedsprisen. Hvis du opsiger, tager du domænet, teksterne, billederne og en kopi af den færdige side med dig, som du kan bruge videre. Vi overdrager den gratis inden for 14 dage.",
      },
    ],
  },

  about: {
    title: `Om ${brand.name}`,
    sectionLabel: "Hvem vi er",
    kicker: `Om ${brand.name}`,
    heading: "Jeg laver hjemmesider, der gør det let at vælge dig.",
    lead: `${brand.name} er et lille bureau med én person bag: mig, Senay. Jeg designer og bygger hver hjemmeside selv, og det er mig, du taler med hele vejen.`,
    portraitAlt: `Senay, der driver ${brand.name}`,
    portraitCaption: `Designer og ejer af ${brand.name}`,
    purpose: {
      kicker: `Hvorfor ${brand.name} findes`,
      title: "Hjemmesiden er hoveddøren til din virksomhed.",
      paragraphs: [
        "Før nogen ringer, booker eller kommer forbi, har de som regel set din hjemmeside. Den er det første indtryk, og den bør være lige så ordentlig som virksomheden.",
        `Derfor hedder det ${brand.name}. Mit job er at bygge den dør: en hurtig og tydelig hjemmeside, der får folk til at tage kontakt, til en pris, du kender på forhånd, og uden binding.`,
      ],
    },
    story: {
      kicker: "Hvem står bag",
      title: "Hej, jeg hedder Senay.",
      paragraphs: [
        `Jeg startede ${brand.name}, fordi [fyll inn: hvorfor du startet, på dansk].`,
        "[fyll inn: bakgrunnen din, på dansk.]",
        "Jeg designer og bygger hver hjemmeside selv, fra den første skitse til siden er live. Sender du en besked, er det mig, der svarer.",
      ],
      signature: "Senay",
    },
    factsTitle: "Kort fortalt",
    facts: [
      { label: "Base", value: "[fyll inn: by eller sted]" },
      { label: "Baggrund", value: "[fyll inn: kort, på dansk]" },
      { label: "Startet", value: "[fyll inn: år]" },
    ],
    emailLabel: "E-mail",
    paragraphs: [
      `${brand.name} laver hjemmesider til virksomheder i hele Norden, på dansk, norsk, svensk, finsk og engelsk. En god hjemmeside indlæses hurtigt og siger tydeligt, hvad du tilbyder. Mere skal den sjældent.`,
      `Senay, som ejer ${brand.name}, designer og bygger hver hjemmeside selv. Når du arbejder med os, er det Senay, du taler med. Spørger du om noget, får du svar fra den, der faktisk laver arbejdet.`,
    ],
    valuesHeading: "Sådan arbejder vi",
    values: [
      { title: "Én kontaktperson", text: "Du taler med den samme person fra den første samtale til lanceringen, og bagefter." },
      { title: "Kendt pris", text: `${m.zero} for at lave hjemmesiden, ingen binding og ingen skjulte gebyrer. ${domainNote}` },
      { title: "Målt kvalitet", text: "Vi måler hastighed og tilgængelighed på alt, hvad vi laver, før det går live." },
    ],
  },

  faqGeneral: [
    {
      q: "Er Facebook eller Instagram ikke nok?",
      a: "Sociale medier er fine ved siden af. Men du ejer ikke profilen, og algoritmen bestemmer, hvem der ser dine opslag. Mange søger på Google, ikke på Facebook, og der er det din hjemmeside, de finder.",
    },
    {
      q: "Jeg er ikke teknisk. Kan jeg finde ud af det?",
      a: "Ja. Vi tager os af det tekniske. Vil du ændre noget, gør vi det for dig. Det er inkluderet i driften. Du kan også få oplæring og gøre det selv.",
    },
    {
      q: "Hvad har I brug for fra mig?",
      a: "Lidt om din virksomhed, hvad du tilbyder, og logo og billeder, hvis du har dem. Resten finder vi ud af sammen i den første samtale.",
    },
    {
      q: "Hvordan kommer vi i gang?",
      a: `Send en besked via kontaktsiden eller på mail. Vi tager en snak, og som regel inden for ${draftDays} arbejdsdage får du et gratis udkast.`,
    },
  ],

  contact: {
    title: "Kontakt os",
    lead: "Fortæl kort om din virksomhed, og hvad du har brug for, så kontakter vi dig.",
    emailDirect: "Du kan også skrive direkte til",
    nextHeading: "Hvad sker der nu?",
    nextSteps: [
      { title: "Du sender en besked", text: "Via formularen eller på mail. Et par sætninger er nok." },
      { title: "Vi kontakter dig", text: "Vi tager en snak om, hvad du har brug for. Den forpligter dig ikke til noget." },
      { title: "Du får et gratis udkast", text: `Som regel inden for ${draftDays} arbejdsdage. Du betaler ingenting, før du vil have siden live.` },
    ],
    form: {
      company: "Virksomhed",
      contact: "E-mail eller telefon",
      name: "Navn",
      optional: "(valgfrit)",
      message: "Hvad har du brug for hjælp til?",
      submit: "Få et gratis udkast",
      sending: "Sender …",
      contactInvalid: "Skriv en e-mailadresse (navn@firma.dk) eller et telefonnummer med mindst 8 cifre.",
      // Takk-panelet når meldingen er sendt (ContactForm): {navn} er fornavnet fra skjemaet.
      thanks: "Tak!",
      thanksName: "Tak, {navn}!",
      thanksLabel: "Det sker nu",
      thanksSteps: [
        "Senay kontakter dig som regel inden for 1 arbejdsdag",
        `Gratis udkast, som regel inden for ${draftDays} arbejdsdage`,
        "Du bestemmer selv, om siden skal gå live",
      ],
      sentMailto: "Dit mailprogram åbner med beskeden færdigskrevet. Den er ikke sendt, før du trykker Send der.",
      error: "Noget gik galt, og beskeden blev ikke sendt. Prøv igen, eller send en mail.",
      fallback: "Du kan også sende beskeden direkte til",
      copy: "Kopiér e-mailadressen",
      copied: "Kopieret!",
      subject: "Henvendelse fra hjemmesiden",
      bodyCompany: "Virksomhed",
      bodyContact: "E-mail eller telefon",
      bodyName: "Navn",
      bodyMessage: "Besked",
    },
  },

  cta: {
    title: "Få et gratis udkast af din hjemmeside",
    lead: `${m.zero} for at lave den. ${m.website}, når den går live, og ${m.perMonth} for drift. Ingen binding. ${m.vat}`,
    primary: "Få et gratis udkast",
    secondary: "Se, hvad der er inkluderet",
  },

  chat: {
    open: "Spørg os",
    openLabel: `Åbn chat med ${brand.name}s assistent`,
    close: "Luk chat",
    title: "Spørg om hjemmesider",
    subtitle: "Assistent · svarer med det samme",
    welcome: `Hej! Jeg er ${brand.name}s assistent. Spørg om pris, domæne, Google eller design, så svarer jeg med det samme.`,
    suggestions: ["Hvad koster en hjemmeside?", "Hvordan bliver jeg synlig på Google?", "Har jeg brug for mit eget domæne?"],
    placeholder: "Skriv dit spørgsmål …",
    send: "Send",
    inputLabel: "Dit spørgsmål",
    suggestionsLabel: "Forslag til spørgsmål",
    thinking: "Skriver …",
    disclaimer: "Automatiske svar. Kontakt os for et konkret tilbud.",
    contact: "Tal med et menneske",
    assistantLabel: "Assistent",
    youLabel: "Dig",
  },

  // TODO: læses igennem og tilpasses før lancering.
  privacy: {
    title: "Sådan behandler vi dine oplysninger",
    sections: [
      {
        title: "Hvem er ansvarlig",
        text: `${brand.name} er dataansvarlig for behandlingen af personoplysninger på denne hjemmeside. Du kan kontakte os på e-mailadressen nederst på siden.`,
      },
      {
        title: "Hvad vi indsamler",
        text: "Når du kontakter os, får vi virksomhedens navn, din e-mailadresse eller dit telefonnummer og dit navn og din besked, hvis du oplyser dem. Vi bruger kun oplysningerne til at svare på din henvendelse og følge op på en eventuel opgave.",
      },
      {
        title: "Sådan virker formularen",
        text: "Beskeder fra kontaktformularen sendes til os på mail via tjenesten Formspree eller via dit eget mailprogram. Hjemmesiden gemmer dem ikke.",
      },
      {
        title: "Chatassistenten",
        text: "Chatassistenten giver automatiske svar og kører kun i din browser. Det, du skriver, sendes ikke til os eller andre og gemmes ikke. Samtalen forsvinder, når du lukker eller genindlæser siden.",
      },
      {
        title: "Cookies",
        text: "Hjemmesiden bruger ikke cookies til sporing eller annoncer.",
      },
      {
        title: "Hvor længe vi gemmer",
        text: "Vi gemmer mails, så længe det er nødvendigt for at svare dig og følge op på en eventuel opgave, og sletter dem, når de ikke længere er nødvendige.",
      },
      {
        title: "Dine rettigheder",
        text: "Du kan bede om indsigt i, rettelse af eller sletning af de oplysninger, vi har om dig. Mener du, at vi behandler dine oplysninger i strid med reglerne, kan du klage til Datatilsynet i Danmark eller til det norske Datatilsynet.",
      },
      {
        title: "Navnet i forhåndsvisningen",
        text: "Skriver du virksomhedens navn i forhåndsvisningen på forsiden, gemmes det kun i din browser, indtil du lukker fanen, så vi kan vise det igen længere nede og udfylde kontaktformularen. Det sendes ikke til os.",
      },
    ],
  },

  notFound: {
    title: "Siden findes ikke",
    text: "Linket kan være forkert, eller siden er flyttet.",
    back: "Til forsiden",
  },
};
