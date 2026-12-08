// Svenskt innehåll. Samma uppbyggnad som no.ts (typen Content).
// TODO: läses igenom av en person med svenska som modersmål före lansering.
// Priserna kommer från priceTable i shared.ts. Tills ägaren har bestämt priser i svenska kronor
// visas de norska priserna, tydligt märkta «NOK».

import type { Content } from "./no";
import { brand, draftDays, formatDate, lighthouse, money } from "./shared";

const m = money("sv");
/** Ved prisene: kunden kjøper og betaler domenet selv, og Frontdor setter det opp gratis (Senays beslutning 08.12.2026). */
const domainNote = "Domänen köper och betalar du själv, och vi sätter upp den gratis.";

export const sv: Content = {
  site: {
    tagline: brand.tagline.sv,
    description:
      `${brand.name} gör snabba hemsidor för företag i hela Norden. Vi gör hemsidan gratis. Är du nöjd betalar du ${m.website} när den går live och ${m.perMonth} för drift. Ingen bindningstid.`,
    locale: "sv_SE",
  },

  nav: {
    home: "Start",
    why: "Varför hemsida",
    demos: "Exempel",
    services: "Tjänster",
    process: "Arbetsgång",
    pricing: "Priser",
    about: "Om oss",
    contact: "Kontakt",
    privacy: "Integritet",
  },

  ui: {
    skipToContent: "Hoppa till innehållet",
    homeLabel: `${brand.name}, till startsidan`,
    mainMenu: "Huvudmeny",
    mobileMenu: "Mobilmeny",
    openMenu: "Öppna menyn",
    closeMenu: "Stäng menyn",
    requestQuote: "Få ett gratis utkast",
    requestQuoteShort: "Gratis utkast",
    language: "Språk",
    chooseLanguage: "Välj språk",
    readMore: "Läs mer",
    getInTouch: "Kontakta oss",
    footerPages: "Sidor",
    footerContact: "Kontakt",
    sendInquiry: "Skicka en förfrågan →",
    footerMenu: "Sidfotsmeny",
    orgNr: "Org.nr",
    sellerHeading: "Företagsuppgifter",
    startHere: "Börja här",
    youGet: "Du får",
    you: "Du",
    we: "Vi",
    step: "Steg",
    included: "Ingår",
    notIncluded: "Ingår inte",
    whatsIncluded: "Det här ingår",
    downside: "Nackdel",
    upside: "Fördel",
    questions: "Frågor",
    whatYouWonder: "Vanliga frågor",
  },

  meta: {
    // TODO: svensk titel är en översättning, inte bekräftad av ägaren.
    home: { title: `${brand.name} – hemsidor för företag i hela Norden`, description: "" },
    why: {
      title: "Varför hemsida",
      description: "Kunderna söker innan de ringer. Med en hemsida dyker ditt företag upp när de letar.",
    },
    demos: {
      title: "Exempel",
      description: "Exempel på hemsidor för 30 branscher, från frisör och kafé till elektriker och snickare.",
    },
    services: {
      title: "Tjänster",
      description: "Design, utveckling, synlighet i sök och drift av hemsidan, från en och samma leverantör.",
    },
    process: {
      title: "Arbetsgång",
      description: "Fyra steg från första samtalet till färdig hemsida. Du vet priset innan vi börjar.",
    },
    pricing: {
      title: "Priser",
      description: `Ett paket: ${m.zero} för att göra hemsidan, ${m.website} när den går live och ${m.perMonth} för drift och underhåll. Ingen bindningstid.`,
    },
    about: {
      title: "Om oss",
      description: `${brand.name} gör snabba hemsidor för företag i hela Norden. Du har samma kontaktperson hela vägen.`,
    },
    contact: {
      title: "Kontakt",
      description: "Berätta kort om ditt företag, så hör vi av oss om en ny hemsida.",
    },
    privacy: { title: "Integritet", description: `Så behandlar ${brand.name} personuppgifter.` },
  },

  hero: {
    title: brand.tagline.sv,
    question: "Kunderna googlar dig. Vad hittar de?",
    lead: "Skriv in namnet på ditt företag och se hur hemsidan kan bli.",
    primaryCta: "Få ett gratis utkast",
    secondaryCta: "Se hur det fungerar",
    scrollHint: "Skrolla ner",
    reassurance: `${m.zero} för utkastet · Oftast klart inom ${draftDays} arbetsdagar · Ingen bindningstid`,
  },
  builder: {
    nameLabel: "Företagets namn",
    namePlaceholder: "Namnet på ditt företag",
    industryLabel: "Bransch",
    build: "Bygg min hemsida",
    fallbackName: "Ditt företag",
    hint: "Hemsidan uppdateras medan du skriver.",
    steps: ["Design", "Text", "Mobil", "Klar"],
    srPreview: "Förhandsvisning av hemsidan för {navn}.",
    doneTitle: "Det här är en snabb skiss.",
    doneText: `Den riktiga hemsidan gör vi gratis, oftast inom ${draftDays} arbetsdagar.`,
    doneCta: "Få detta som gratis utkast",
    contactMessage: "Jag vill ha en hemsida som skissen, för {bransje}.",
  },
  industry: {
    eyebrow: "Hemsida för {bransje}",
    title: "Hemsida för {bransje}",
    lead: `Vi gör hemsidan gratis. Du får oftast ett utkast inom ${draftDays} arbetsdagar och betalar bara om du vill ha den live: ${m.website} vid lansering och ${m.perMonth} för drift. Ingen bindningstid. ${m.vat}`,
    metaDescription: `Hemsida för {bransje}: gratis utkast, oftast inom ${draftDays} arbetsdagar, ${m.website} vid lansering och ${m.perMonth}. Ingen bindningstid, och du äger sidan.`,
    primaryCta: "Få ett gratis utkast",
    needsTitle: "Det här bör din hemsida ha",
    needsLead: "Det här letar kunderna efter när de hittar dig på Google. Vi bygger in det från start.",
    exampleTitle: "Så kan den se ut",
    exampleNote: "Företaget i exemplet är påhittat. Din hemsida görs från grunden.",
    openExample: "Öppna exemplet i full storlek",
    pricingTitle: "Vad det kostar",
    otherTitle: "Andra branscher",
    footerTitle: "Branscher",
    allIndustries: "Alla branscher",
    needs: {
      beauty: ["Bokning på nätet, dygnet runt", "Behandlingar och priser samlade", "Bilder som visar stämningen", "Öppettider och vägbeskrivning"],
      health: ["Tidsbokning eller enkel kontakt", "Vad ni behandlar, förklarat enkelt", "Vilka som jobbar där", "Adress, parkering och öppettider"],
      food: ["En meny med priser som är lätt att läsa", "Öppettider och var ni ligger", "Bordsbokning eller beställning", "Bilder på maten och stället"],
      trades: ["Dina tjänster kort förklarade", "Ett formulär för att begära offert", "Bilder från jobb ni har gjort", "Vilka områden ni täcker"],
      services: ["Vad ni erbjuder, och för vem", "Ett enkelt sätt att ta kontakt", "Vilka ni är", "Svar på de vanligaste frågorna"],
      retail: ["Sortimentet visat med bra bilder", "Öppettider och var butiken ligger", "Nyheter och erbjudanden", "Kontakt och beställning"],
    },
  },
  proof: {
    title: "Hur snabb är den här sidan? Vi mätte den.",
    lead: "Vi mäter hemsidorna vi gör med Google Lighthouse. Så här presterar sidan du läser nu.",
    outOf: "av 100",
    labels: { performance: "Hastighet", accessibility: "Tillgänglighet", bestPractices: "Bästa praxis", seo: "SEO" },
    note: `Uppmätt på mobil den ${formatDate("sv", lighthouse.measured)}.`,
  },
  story: {
    label: "Så väljer kunderna",
    query: "frisör nära mig",
    searchLabel: "Sök",
    tabs: ["Alla", "Kartor", "Bilder"],
    steps: [
      { kicker: "Klockan är 20.14", text: "En kund behöver en frisör och söker i mobilen." },
      { kicker: "Tre sekunder senare", text: "Hon tittar på de första träffarna och väljer bland dem." },
      { kicker: "Ditt företag", text: "Du har ingen hemsida, så du syns inte." },
      { kicker: "Med en hemsida", text: "Nu syns du i sökningen, och hon ringer dig." },
    ],
    results: [
      { name: "Salong Lycka", url: "salonglycka.se", text: "Frisör i centrum · Öppet nu · Boka tid på nätet" },
      { name: "Klipp & Co", url: "klippochco.se", text: "Dam- och herrklippning · Boka tid på nätet" },
      { name: "Hårstudio Norr", url: "harstudionorr.se", text: "Färg, slingor och styling · Öppet till 21" },
    ],
    you: { name: "Ditt företag", missing: "Ingen hemsida hittades", url: "dittforetag.se", text: "Din frisörsalong · Öppet nu · Boka tid på nätet" },
    fictional: "Exempel med påhittade företag",
  },

  statement: "När någon behöver det du erbjuder söker de först. Det de hittar där avgör vem de ringer.",
  // TODO: svenskt slagord är inte bestämt (se brand.ts). Visas inte förrän det finns.
  slogan: brand.slogan.sv,

  personal: {
    priceTitle: "Vad hemsidan för {navn} kostar",
    ctaTitle: "Få ett gratis utkast av hemsidan för {navn}",
    progressLead: "Du har redan tagit första steget.",
    progressSteps: ["Skiss", "Gratis utkast", "Live"],
  },

  numbers: {
    title: "Vad det kostar",
    items: [
      { value: 0, prefix: m.prefix, suffix: m.suffix, label: "för att göra hemsidan" },
      { value: m.websiteAmount, prefix: m.prefix, suffix: m.suffix, label: "när den går live" },
      { value: m.hostingAmount, prefix: m.prefix, suffix: `${m.suffix}${m.perMonthSuffix}`, label: "för drift och små ändringar" },
    ],
    note: `Ingen bindningstid. Du äger hemsidan. ${m.vat} ${domainNote}`,
    link: "Se vad som ingår",
  },

  demos: {
    title: "Exempel på hemsidor",
    homeTitle: "Hitta din bransch bland 30 exempel",
    homeLead: "Företagen är påhittade. Din hemsida görs från grunden.",
    lead: "Välj en bransch. Företagen är påhittade, och din hemsida görs från grunden.",
    all: "Alla",
    open: "Öppna i full storlek",
    choose: "Välj bransch",
    showing: "Visar exempel för",
    fictional: "Exempel, påhittat företag",
    /** Merket i nettleserlinja over hver forhåndsvisning. */
    badge: "Exempel",
    allExamples: "Se alla exempel",
    random: "Visa mig ett slumpvis exempel",
    bannerText: `Det här är ett exempel gjort av ${brand.name}. Företaget är påhittat.`,
    bannerCta: "Vill du ha en sådan hemsida?",
    backToExamples: "← Alla exempel",
    count: "branscher",
  },

  agencies: {
    title: "Skillnaden mot en vanlig webbyrå",
    others: {
      label: "",
      title: "Vanlig webbyrå",
      items: [
        "Tiotusentals kronor i förskott innan du ser något",
        "Veckor av väntan",
        "Du betalar innan du vet om det blir bra",
        "Bindningstid och långa avtal",
        "Byrån äger ofta din hemsida",
      ],
    },
    us: {
      label: "",
      title: `${brand.name}`,
      items: [
        `${m.zero} i startavgift`,
        `Första utkastet, oftast inom ${draftDays} arbetsdagar`,
        "Du ser resultatet innan du betalar",
        "Ingen bindningstid och inga dolda avgifter",
        "Du äger hemsida, domän och innehåll",
      ],
    },
    note: `Vi gör hemsidan gratis. Du betalar ${m.website} först när den går live, och sedan ${m.perMonth} för drift. ${m.vat}`,
    cta: "Få ett gratis utkast",
  },

  why: {
    eyebrow: "Varför hemsida",
    title: "Varför ditt företag behöver en hemsida",
    lead: "Folk kollar upp företag på nätet innan de handlar. Finns du inte där väljer de någon som gör det.",
    reasonsHeading: "Fyra skäl",
    items: [
      {
        title: "Kunderna söker innan de ringer",
        text: "När någon behöver det du erbjuder börjar de på Google. Utan hemsida är det dina konkurrenter som hittas.",
      },
      {
        title: "Ett seriöst första intryck",
        text: "En prydlig hemsida visar att företaget är seriöst. Ett dåligt första intryck kostar dig kunder du aldrig får höra om.",
      },
      {
        title: "Svar även när du har stängt",
        text: "Hemsidan svarar på de vanliga frågorna och tar emot förfrågningar när du är upptagen eller har stängt.",
      },
      {
        title: "Du bestämmer själv",
        text: "Facebook och Instagram ägs av andra, och algoritmen bestämmer vem som ser dig. På din egen hemsida är det du som bestämmer.",
      },
    ],
  },

  comparison: {
    title: "Utan och med hemsida",
    without: {
      title: "Utan hemsida",
      items: [
        "Kunderna hittar din konkurrent på Google",
        "Du verkar mindre seriös än du är",
        "Informationen är utspridd och svår att hitta",
        "Du missar förfrågningar utanför arbetstid",
      ],
    },
    with: {
      title: `Med hemsida från ${brand.name}`,
      items: [
        "Du syns när kunderna söker",
        "Ett prydligt första intryck",
        "Tjänster, priser och kontaktuppgifter samlade på ett ställe",
        "Förfrågningar även när du har stängt",
      ],
    },
    cta: "Få ett gratis utkast",
  },

  services: {
    title: "Det här gör vi",
    lead: "Vi gör hemsidan och håller den igång efteråt. Du har en enda leverantör att hålla kontakten med.",
    listLabel: "Våra tjänster",
    items: [
      {
        title: "Design",
        text: "En design som passar ditt företag. Besökarna ska snabbt se vad du erbjuder och hur de kontaktar dig.",
        includes: ["Design i dina färger och din stil", "Tydlig struktur och navigering", "Anpassad för mobil, surfplatta och dator"],
      },
      {
        title: "Utveckling",
        text: "Sidorna laddas snabbt och fungerar lika bra i mobilen som på datorn.",
        includes: ["Snabb laddning", "Kontaktformulär", "Utbildning i att uppdatera innehållet"],
      },
      {
        title: "Synlighet i sök",
        text: "Teknisk uppsättning som gör att Google förstår din sida, så att du kan hittas när folk söker efter det du erbjuder.",
        includes: ["Rätt struktur och metadata", "Bild och text när sidan delas", "Grundläggande sökmotoroptimering"],
      },
      {
        title: "Drift",
        text: "Vi håller hemsidan uppe och uppdaterad, och gör små ändringar i text och bilder, upp till 1 timme i månaden. Större jobb prissätts separat. Hemsidan är fortfarande din.",
        includes: ["Hosting och drift", "Säkerhetsuppdateringar", "Små ändringar, upp till 1 timme i månaden"],
      },
    ],
  },

  process: {
    title: "Från första samtalet till färdig hemsida",
    lead: "Fyra steg. Du vet hela tiden vad som kommer härnäst, och vad det kostar.",
    listLabel: "Stegen",
    steps: [
      {
        title: "Samtal",
        text: "Vi börjar med ett samtal om ditt företag och vad hemsidan ska göra för dig.",
        you: "Berättar om företaget och vad du behöver.",
        we: "Ställer frågor och säger vad vi skulle göra.",
      },
      {
        title: "Gratis utkast",
        text: `Du får ett första utkast till hemsidan, oftast inom ${draftDays} arbetsdagar. Det är gratis och förpliktar dig inte till något.`,
        you: "Tittar på utkastet och säger vad du vill ändra.",
        we: "Gör utkastet och justerar tills du är nöjd.",
      },
      {
        title: "Design och utveckling",
        text: "Vi gör designen och bygger sidan. Du får se den under arbetets gång och ge feedback innan vi går vidare.",
        you: "Skickar text, logotyp och bilder, och ger feedback.",
        we: "Designar, bygger och testar i mobil och på dator.",
      },
      {
        title: "Lansering",
        text: "Är du nöjd publicerar vi hemsidan. Först då betalar du. Vi visar dig hur du uppdaterar den.",
        you: "Delar hemsidan med dina kunder.",
        we: "Publicerar, lär dig hur den fungerar och håller sidan uppdaterad.",
      },
    ],
  },

  pricing: {
    title: "Vad det kostar",
    domainNote,
    lead: `Vi gör hemsidan gratis. Är du nöjd betalar du ${m.website} när den går live, och sedan ${m.hosting} i månaden för drift och underhåll. Ingen bindningstid. ${m.vat}`,
    packagesHeading: "Paketet",
    note: "Är du inte nöjd betalar du ingenting. Vill du ha något helt nytt, som en webbshop, får du först en egen offert med fast pris. Vi säljer bara till företag med organisationsnummer.",
    faqTitle: "Frågor om priset",
    bundle: {
      name: "Hemsida + drift",
      badge: "Drift ingår",
      description: "Vi gör hemsidan gratis och tar hand om driften efteråt.",
      steps: [
        { price: "0", label: "för att göra hemsidan", note: "Du ser resultatet innan du betalar" },
        { price: m.websiteNumber, label: "när hemsidan går live", note: "Engångsbelopp, bara om du är nöjd" },
        { price: m.hostingNumber, label: "per månad", note: `Drift och underhåll · under ${m.perDay} om dagen` },
      ],
      guarantee: {
        title: "Du äger hemsidan",
        text: "Säger du upp tjänsten får du domänen, texterna, bilderna och en kopia av den färdiga sidan. Vi lämnar över den gratis inom 14 dagar.",
      },
      featuresTitle: "Det här ingår",
      featureGroups: [
        {
          title: "Hemsidan",
          items: [`Första utkastet, oftast inom ${draftDays} arbetsdagar`, "Design gjord för dig, i dina färger", "Anpassad för mobil, surfplatta och dator", "Kontaktformulär"],
        },
        {
          title: "Drift och trygghet",
          items: ["Grundläggande sökmotoroptimering", "Hosting och drift", "Säkerhetsuppdateringar", "Små ändringar, upp till 1 timme i månaden"],
        },
        {
          title: "Du och vi",
          items: ["Utbildning i att uppdatera innehållet", "Fast kontaktperson", "Du äger hemsida, domän och innehåll", "Ingen bindningstid, säg upp när du vill"],
        },
      ],
      cta: "Få ett gratis utkast",
    },
    faq: [
      {
        q: "Vad kostar det?",
        a: `Det kostar ${m.zero} att få hemsidan gjord. Är du nöjd och vill ha den live betalar du ${m.website} en gång, och sedan ${m.hosting} i månaden för drift och underhåll. Ingen bindningstid. ${m.vat}`,
      },
      {
        q: `Vad får jag för ${m.hosting} i månaden?`,
        a: "Hosting, säkerhetsuppdateringar och små ändringar i text och bilder, upp till 1 timme i månaden. Säg till, så fixar vi det. Större jobb prissätts separat.",
      },
      {
        q: "Vad händer om jag inte blir nöjd?",
        a: "Då betalar du ingenting. Du är inte bunden till något förrän du själv väljer att lägga ut hemsidan live.",
      },
      {
        q: "Vem äger hemsidan?",
        a: "Du. Hemsidan, domänen och innehållet är ditt. Vi sköter driften åt dig, men äganderätten stannar hos dig, även om du en dag vill byta leverantör.",
      },
      {
        q: "Tillkommer det något?",
        a: `Inte till oss: ${m.website} när sidan går live och ${m.hosting} i månaden, och det är allt. ${domainNote} Vill du ha något helt nytt, som en webbshop, får du först en egen offert med fast pris, och du bestämmer själv om du vill ha det. ${m.vat}`,
      },
      {
        q: "Kan jag säga upp?",
        a: "Ja, när du vill. Det finns ingen bindningstid på månadspriset. Säger du upp tar du med dig domänen, texterna, bilderna och en kopia av den färdiga sidan, som du kan fortsätta använda. Vi lämnar över den gratis inom 14 dagar.",
      },
    ],
  },

  about: {
    title: `Om ${brand.name}`,
    sectionLabel: "Vilka vi är",
    kicker: `Om ${brand.name}`,
    heading: "Jag gör hemsidor som gör det lätt att välja dig.",
    lead: `${brand.name} är en liten byrå med en person bakom: jag, Senay. Jag designar och bygger varje hemsida själv, och det är mig du pratar med hela vägen.`,
    portraitAlt: `Senay, som driver ${brand.name}`,
    portraitCaption: `Designer och ägare av ${brand.name}`,
    purpose: {
      kicker: `Varför ${brand.name} finns`,
      title: "Hemsidan är ytterdörren till ditt företag.",
      paragraphs: [
        "Innan någon ringer, bokar eller kommer förbi har de oftast sett din hemsida. Den är det första intrycket, och den bör vara lika ordentlig som företaget.",
        `Därför heter det ${brand.name}. Mitt jobb är att bygga den dörren: en snabb och tydlig hemsida som får folk att höra av sig, till ett pris du vet i förväg och utan bindningstid.`,
      ],
    },
    story: {
      kicker: "Vem som står bakom",
      title: "Hej, jag heter Senay.",
      paragraphs: [
        `Jag startade ${brand.name} för att [fyll inn: hvorfor du startet, på svensk].`,
        "[fyll inn: bakgrunnen din, på svensk.]",
        "Jag designar och bygger varje hemsida själv, från första skissen tills sidan är live. Skickar du ett meddelande är det jag som svarar.",
      ],
      signature: "Senay",
    },
    factsTitle: "Kort sagt",
    facts: [
      { label: "Bas", value: "[fyll inn: ort]" },
      { label: "Bakgrund", value: "[fyll inn: kort, på svensk]" },
      { label: "Startade", value: "[fyll inn: år]" },
    ],
    emailLabel: "E-post",
    paragraphs: [
      `${brand.name} gör hemsidor för företag i hela Norden, på svenska, norska, danska, finska och engelska. En bra hemsida laddas snabbt och säger tydligt vad du erbjuder. Mer behöver den sällan.`,
      `Senay, som äger ${brand.name}, designar och bygger varje hemsida själv. När du jobbar med oss är det Senay du pratar med. Frågar du något får du svar av den som faktiskt gör jobbet.`,
    ],
    valuesHeading: "Så jobbar vi",
    values: [
      { title: "En kontaktperson", text: "Du pratar med samma person från första samtalet till lanseringen, och efteråt." },
      { title: "Känt pris", text: `${m.zero} för att göra hemsidan, ingen bindningstid och inga dolda avgifter. ${domainNote}` },
      { title: "Uppmätt kvalitet", text: "Vi mäter hastighet och tillgänglighet på allt vi gör, innan det går live." },
    ],
  },

  faqGeneral: [
    {
      q: "Räcker det inte med Facebook eller Instagram?",
      a: "Sociala medier är bra som komplement. Men du äger inte profilen, och algoritmen bestämmer vem som ser dina inlägg. Många söker på Google, inte på Facebook, och där är det din hemsida de hittar.",
    },
    {
      q: "Jag är inte teknisk. Klarar jag det här?",
      a: "Ja. Vi tar hand om det tekniska. Vill du ändra något gör vi det åt dig. Det ingår i driften. Du kan också få utbildning och göra det själv.",
    },
    {
      q: "Vad behöver ni från mig?",
      a: "Lite om ditt företag, vad du erbjuder, och logotyp och bilder om du har. Resten kommer vi fram till tillsammans i första samtalet.",
    },
    {
      q: "Hur kommer vi i gång?",
      a: `Skicka ett meddelande via kontaktsidan eller per mejl. Vi tar ett samtal, och oftast inom ${draftDays} arbetsdagar får du ett gratis utkast.`,
    },
  ],

  contact: {
    title: "Kontakta oss",
    lead: "Berätta kort om ditt företag och vad du behöver, så hör vi av oss.",
    emailDirect: "Du kan också mejla direkt till",
    nextHeading: "Vad händer sedan?",
    nextSteps: [
      { title: "Du skickar ett meddelande", text: "Via formuläret eller per mejl. Ett par meningar räcker." },
      { title: "Vi hör av oss", text: "Vi tar ett samtal om vad du behöver. Det förpliktar dig inte till något." },
      { title: "Du får ett gratis utkast", text: `Oftast inom ${draftDays} arbetsdagar. Du betalar ingenting förrän du vill ha sidan live.` },
    ],
    form: {
      company: "Företag",
      contact: "E-post eller telefon",
      name: "Namn",
      optional: "(valfritt)",
      message: "Vad behöver du hjälp med?",
      submit: "Få ett gratis utkast",
      sending: "Skickar …",
      contactInvalid: "Skriv en e-postadress (namn@foretag.se) eller ett telefonnummer med minst 8 siffror.",
      // Takk-panelet når meldingen er sendt (ContactForm): {navn} er fornavnet fra skjemaet.
      thanks: "Tack!",
      thanksName: "Tack, {navn}!",
      thanksLabel: "Det här händer nu",
      thanksSteps: [
        "Senay hör oftast av sig inom 1 arbetsdag",
        `Gratis utkast, oftast inom ${draftDays} arbetsdagar`,
        "Du bestämmer själv om sidan ska publiceras",
      ],
      sentMailto: "Ditt e-postprogram öppnas med meddelandet färdigskrivet. Det skickas inte förrän du trycker på Skicka där.",
      error: "Något gick fel, och meddelandet skickades inte. Försök igen, eller skicka ett mejl.",
      fallback: "Du kan också skicka meddelandet direkt till",
      copy: "Kopiera e-postadressen",
      copied: "Kopierad!",
      subject: "Förfrågan från hemsidan",
      bodyCompany: "Företag",
      bodyContact: "E-post eller telefon",
      bodyName: "Namn",
      bodyMessage: "Meddelande",
    },
  },

  cta: {
    title: "Få ett gratis utkast av din hemsida",
    lead: `${m.zero} för att göra den. ${m.website} när den går live, och ${m.perMonth} för drift. Ingen bindningstid. ${m.vat}`,
    primary: "Få ett gratis utkast",
    secondary: "Se vad som ingår",
  },

  chat: {
    open: "Fråga oss",
    openLabel: `Öppna chatten med ${brand.name}s assistent`,
    close: "Stäng chatten",
    title: "Fråga om hemsidor",
    subtitle: "Assistent · svarar direkt",
    welcome: `Hej! Jag är ${brand.name}s assistent. Fråga om pris, domän, Google eller design, så svarar jag direkt.`,
    suggestions: ["Vad kostar en hemsida?", "Hur syns jag på Google?", "Behöver jag en egen domän?"],
    placeholder: "Skriv din fråga …",
    send: "Skicka",
    inputLabel: "Din fråga",
    suggestionsLabel: "Förslag på frågor",
    thinking: "Skriver …",
    disclaimer: "Automatiska svar. Kontakta oss för en konkret offert.",
    contact: "Prata med en människa",
    assistantLabel: "Assistent",
    youLabel: "Du",
  },

  // TODO: läses igenom och anpassas före lansering.
  privacy: {
    title: "Så behandlar vi dina uppgifter",
    sections: [
      {
        title: "Vem som är ansvarig",
        text: `${brand.name} är personuppgiftsansvarig för behandlingen av personuppgifter på den här hemsidan. Du når oss på e-postadressen längst ner på sidan.`,
      },
      {
        title: "Vad vi samlar in",
        text: "När du kontaktar oss får vi företagsnamnet, din e-postadress eller ditt telefonnummer, och ditt namn och meddelande om du anger dem. Vi använder uppgifterna bara för att svara på förfrågan och följa upp ett eventuellt uppdrag.",
      },
      {
        title: "Hur formuläret fungerar",
        text: "Meddelanden från kontaktformuläret når oss per e-post via tjänsten Formspree, eller via ditt eget e-postprogram. Hemsidan sparar dem inte.",
      },
      {
        title: "Chattassistenten",
        text: "Chattassistenten ger automatiska svar och körs bara i din webbläsare. Det du skriver skickas inte till oss eller någon annan och sparas inte. Samtalet försvinner när du stänger eller laddar om sidan.",
      },
      {
        title: "Kakor",
        text: "Hemsidan använder inte kakor (cookies) för spårning eller annonser.",
      },
      {
        title: "Hur länge vi sparar",
        text: "Vi sparar mejl så länge det behövs för att svara dig och följa upp ett eventuellt uppdrag, och raderar dem när de inte längre behövs.",
      },
      {
        title: "Dina rättigheter",
        text: "Du kan begära tillgång till, rättelse av eller radering av de uppgifter vi har om dig. Om du anser att vi behandlar dina uppgifter i strid med reglerna kan du klaga hos Integritetsskyddsmyndigheten (IMY) eller hos norska Datatilsynet.",
      },
      {
        title: "Namnet i förhandsvisningen",
        text: "Skriver du företagsnamnet i förhandsvisningen på startsidan sparas det bara i din webbläsare tills du stänger fliken, så att vi kan visa det igen längre ner och fylla i kontaktformuläret. Det skickas inte till oss.",
      },
    ],
  },

  notFound: {
    title: "Sidan finns inte",
    text: "Länken kan vara fel, eller så har sidan flyttats.",
    back: "Till startsidan",
  },
};
