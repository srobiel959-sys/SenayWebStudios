// Suomenkielinen sisältö. Sama rakenne kuin no.ts-tiedostossa (tyyppi Content).
// TODO: suomea äidinkielenään puhuva tarkistaa tekstit ennen julkaisua.
// Hinnat tulevat shared.ts-tiedoston priceTable-taulukosta. Kunnes omistaja on päättänyt hinnat euroina,
// näytetään Norjan hinnat selvästi merkittyinä («NOK»).

import type { Content } from "./no";
import { brand, draftDays, formatDate, lighthouse, money } from "./shared";

const m = money("fi");
/** Ved prisene: kunden kjøper og betaler domenet selv, og Frontdor setter det opp gratis (Senays beslutning 08.12.2026). */
const domainNote = "Ostat ja maksat verkkotunnuksen itse, ja me otamme sen käyttöön maksutta.";
/** «Frontdorin» – nimen genetiivi. */
const brandGen = `${brand.name}in`;

export const fi: Content = {
  site: {
    tagline: brand.tagline.fi,
    description:
      `${brand.name} tekee nopeat kotisivut yrityksille kaikkialla Pohjoismaissa. Teemme kotisivut ilmaiseksi. Jos olet tyytyväinen, maksat ${m.website}, kun sivut julkaistaan, ja ${m.perMonth} ylläpidosta. Ei sitoutumisaikaa.`,
    locale: "fi_FI",
  },

  nav: {
    home: "Etusivu",
    why: "Miksi kotisivut",
    demos: "Esimerkit",
    services: "Palvelut",
    process: "Näin toimimme",
    pricing: "Hinnat",
    about: "Meistä",
    contact: "Yhteystiedot",
    privacy: "Tietosuoja",
  },

  ui: {
    skipToContent: "Siirry sisältöön",
    homeLabel: `${brand.name}, etusivulle`,
    mainMenu: "Päävalikko",
    mobileMenu: "Mobiilivalikko",
    openMenu: "Avaa valikko",
    closeMenu: "Sulje valikko",
    requestQuote: "Pyydä ilmainen luonnos",
    requestQuoteShort: "Ilmainen luonnos",
    language: "Kieli",
    chooseLanguage: "Valitse kieli",
    readMore: "Lue lisää",
    getInTouch: "Ota yhteyttä",
    footerPages: "Sivut",
    footerContact: "Yhteystiedot",
    sendInquiry: "Lähetä yhteydenotto →",
    footerMenu: "Alavalikko",
    orgNr: "Org.nr.",
    sellerHeading: "Yrityksen tiedot",
    startHere: "Aloita tästä",
    youGet: "Saat",
    you: "Sinä",
    we: "Me",
    step: "Vaihe",
    included: "Sisältyy",
    notIncluded: "Ei sisälly",
    whatsIncluded: "Mitä hintaan sisältyy",
    downside: "Haitta",
    upside: "Etu",
    questions: "Kysymykset",
    whatYouWonder: "Usein kysyttyä",
  },

  meta: {
    // TODO: suomenkielinen otsikko on käännös, omistaja ei ole vahvistanut sitä.
    home: { title: `${brand.name} – kotisivut yrityksille kaikkialla Pohjoismaissa`, description: "" },
    why: {
      title: "Miksi kotisivut",
      description: "Asiakkaat etsivät ennen kuin soittavat. Kotisivujen ansiosta yrityksesi löytyy, kun sitä etsitään.",
    },
    demos: {
      title: "Esimerkit",
      description: "Esimerkkejä kotisivuista 30 toimialalle, kampaamoista ja kahviloista sähköasentajiin ja kirvesmiehiin.",
    },
    services: {
      title: "Palvelut",
      description: "Suunnittelu, toteutus, näkyvyys hakukoneissa ja kotisivujen ylläpito samalta toimittajalta.",
    },
    process: {
      title: "Näin toimimme",
      description: "Neljä vaihetta ensimmäisestä keskustelusta valmiisiin kotisivuihin. Tiedät hinnan ennen kuin aloitamme.",
    },
    pricing: {
      title: "Hinnat",
      description: `Yksi paketti: ${m.zero} kotisivujen tekemisestä, ${m.website} julkaisun yhteydessä ja ${m.perMonth} ylläpidosta. Ei sitoutumisaikaa.`,
    },
    about: {
      title: "Meistä",
      description: `${brand.name} tekee nopeat kotisivut yrityksille kaikkialla Pohjoismaissa. Sinulla on sama yhteyshenkilö koko ajan.`,
    },
    contact: {
      title: "Yhteystiedot",
      description: "Kerro lyhyesti yrityksestäsi, niin otamme yhteyttä uusista kotisivuista.",
    },
    privacy: { title: "Tietosuoja", description: `Näin ${brand.name} käsittelee henkilötietoja.` },
  },

  hero: {
    title: brand.tagline.fi,
    question: "Asiakkaat googlaavat sinut. Mitä he löytävät?",
    lead: "Kirjoita yrityksesi nimi ja katso, millaiset kotisivut sinulla voisi olla.",
    primaryCta: "Pyydä ilmainen luonnos",
    secondaryCta: "Katso, miten se toimii",
    scrollHint: "Vieritä alas",
    reassurance: `Luonnos ${m.zero} · Yleensä valmis ${draftDays} arkipäivässä · Ei sitoutumisaikaa`,
  },
  builder: {
    nameLabel: "Yrityksen nimi",
    namePlaceholder: "Yrityksesi nimi",
    industryLabel: "Toimiala",
    build: "Rakenna kotisivuni",
    fallbackName: "Yrityksesi",
    hint: "Kotisivut päivittyvät sitä mukaa kuin kirjoitat.",
    steps: ["Ulkoasu", "Teksti", "Mobiili", "Valmis"],
    srPreview: "Kotisivujen esikatselu: {navn}.",
    doneTitle: "Tämä on nopea luonnos.",
    doneText: `Teemme oikeat kotisivut ilmaiseksi, yleensä ${draftDays} arkipäivän kuluessa.`,
    doneCta: "Saa tämä ilmaisena luonnoksena",
    contactMessage: "Haluaisin luonnoksen kaltaiset kotisivut, jotka sopivat {bransje}.",
  },
  industry: {
    eyebrow: "Kotisivut {bransje}",
    title: "Kotisivut {bransje}",
    lead: `Teemme kotisivut ilmaiseksi. Saat luonnoksen yleensä ${draftDays} arkipäivän kuluessa ja maksat vain, jos haluat julkaista sivut: ${m.website} julkaisun yhteydessä ja ${m.perMonth} ylläpidosta. Ei sitoutumisaikaa. ${m.vat}`,
    metaDescription: `Kotisivut {bransje}: ilmainen luonnos yleensä ${draftDays} arkipäivässä, ${m.website} julkaisun yhteydessä ja ${m.perMonth}. Ei sitoutumisaikaa, ja sivut ovat sinun.`,
    primaryCta: "Pyydä ilmainen luonnos",
    needsTitle: "Tätä kotisivuillasi kannattaa olla",
    needsLead: "Tätä asiakkaat etsivät, kun he löytävät sinut Googlesta. Rakennamme sen mukaan alusta asti.",
    exampleTitle: "Tältä ne voisivat näyttää",
    exampleNote: "Esimerkin yritys on keksitty. Sinun kotisivusi tehdään alusta alkaen.",
    openExample: "Avaa esimerkki täysikokoisena",
    pricingTitle: "Mitä se maksaa",
    otherTitle: "Muut toimialat",
    footerTitle: "Toimialat",
    allIndustries: "Kaikki toimialat",
    needs: {
      beauty: ["Ajanvaraus netissä ympäri vuorokauden", "Hoidot ja hinnat samassa paikassa", "Kuvat, jotka välittävät tunnelman", "Aukioloajat ja ajo-ohjeet"],
      health: ["Ajanvaraus tai helppo yhteydenotto", "Mitä hoidatte, selitettynä selkeästi", "Ketkä siellä työskentelevät", "Osoite, pysäköinti ja aukioloajat"],
      food: ["Helppolukuinen ruokalista hintoineen", "Aukioloajat ja sijainti", "Pöytävaraus tai tilaus", "Kuvia ruoasta ja paikasta"],
      trades: ["Palvelusi lyhyesti selitettynä", "Lomake tarjouspyyntöä varten", "Kuvia tekemistänne töistä", "Alueet, joilla toimitte"],
      services: ["Mitä tarjoatte ja kenelle", "Helppo tapa ottaa yhteyttä", "Keitä olette", "Vastaukset yleisimpiin kysymyksiin"],
      retail: ["Valikoima hyvillä kuvilla esiteltynä", "Aukioloajat ja myymälän sijainti", "Uutuudet ja tarjoukset", "Yhteydenotto ja tilaaminen"],
    },
  },
  proof: {
    title: "Kuinka nopea tämä sivu on? Mittasimme sen.",
    lead: "Mittaamme tekemämme kotisivut Google Lighthousella. Nämä ovat juuri lukemasi sivun tulokset.",
    outOf: "/ 100",
    labels: { performance: "Nopeus", accessibility: "Saavutettavuus", bestPractices: "Parhaat käytännöt", seo: "SEO" },
    note: `Mitattu mobiililla ${formatDate("fi", lighthouse.measured)}.`,
  },
  story: {
    label: "Näin asiakkaat valitsevat",
    query: "kampaamo lähellä",
    searchLabel: "Hae",
    tabs: ["Kaikki", "Kartat", "Kuvat"],
    steps: [
      { kicker: "Kello on 20.14", text: "Asiakas tarvitsee kampaajan ja hakee puhelimellaan." },
      { kicker: "Kolme sekuntia myöhemmin", text: "Hän katsoo ensimmäisiä hakutuloksia ja valitsee niistä." },
      { kicker: "Sinun yrityksesi", text: "Sinulla ei ole kotisivuja, joten et näy haussa." },
      { kicker: "Kotisivujen kanssa", text: "Nyt näyt haussa, ja hän soittaa sinulle." },
    ],
    results: [
      { name: "Salonki Onni", url: "salonkionni.fi", text: "Kampaamo keskustassa · Avoinna nyt · Varaa aika netissä" },
      { name: "Leikkaamo & Co", url: "leikkaamo.fi", text: "Naisten ja miesten leikkaukset · Varaa aika netissä" },
      { name: "Hiusstudio Pohjoinen", url: "hiusstudiopohjoinen.fi", text: "Värit, raidat ja kampaukset · Avoinna klo 21 asti" },
    ],
    you: { name: "Sinun yrityksesi", missing: "Kotisivuja ei löytynyt", url: "yrityksesi.fi", text: "Sinun kampaamosi · Avoinna nyt · Varaa aika netissä" },
    fictional: "Esimerkki keksityillä yrityksillä",
  },

  statement: "Kun joku tarvitsee sitä, mitä tarjoat, hän etsii ensin netistä. Se, mitä hän sieltä löytää, ratkaisee, kenelle hän soittaa.",
  // TODO: suomenkielistä iskulausetta ei ole päätetty (ks. brand.ts). Ei näytetä ennen kuin se on olemassa.
  slogan: brand.slogan.fi,

  personal: {
    priceTitle: "Mitä kotisivut maksavat – {navn}",
    ctaTitle: "Pyydä ilmainen luonnos kotisivuista – {navn}",
    progressLead: "Olet jo ottanut ensimmäisen askeleen.",
    progressSteps: ["Hahmotelma", "Ilmainen luonnos", "Julkaisu"],
  },

  numbers: {
    title: "Mitä se maksaa",
    items: [
      { value: 0, prefix: m.prefix, suffix: m.suffix, label: "kotisivujen tekemisestä" },
      { value: m.websiteAmount, prefix: m.prefix, suffix: m.suffix, label: "kun sivut julkaistaan" },
      { value: m.hostingAmount, prefix: m.prefix, suffix: `${m.suffix}${m.perMonthSuffix}`, label: "ylläpidosta ja pienistä muutoksista" },
    ],
    note: `Ei sitoutumisaikaa. Kotisivut ovat sinun. ${m.vat} ${domainNote}`,
    link: "Katso, mitä hintaan sisältyy",
  },

  demos: {
    title: "Esimerkkejä kotisivuista",
    homeTitle: "Löydä oma toimialasi 30 esimerkin joukosta",
    homeLead: "Yritykset ovat keksittyjä. Sinun kotisivusi tehdään alusta alkaen.",
    lead: "Valitse toimiala. Yritykset ovat keksittyjä, ja sinun kotisivusi tehdään alusta alkaen.",
    all: "Kaikki",
    open: "Avaa täysikokoisena",
    choose: "Valitse toimiala",
    showing: "Esimerkki toimialalta",
    fictional: "Esimerkki, keksitty yritys",
    /** Merket i nettleserlinja over hver forhåndsvisning. */
    badge: "Esimerkki",
    allExamples: "Katso kaikki esimerkit",
    random: "Näytä satunnainen esimerkki",
    bannerText: `Tämä on ${brandGen} tekemä esimerkki. Yritys on keksitty.`,
    bannerCta: "Haluatko tällaiset kotisivut?",
    backToExamples: "← Kaikki esimerkit",
    count: "toimialaa",
  },

  agencies: {
    title: "Ero tavalliseen mainostoimistoon",
    others: {
      label: "",
      title: "Tavallinen mainostoimisto",
      items: [
        "Tuhansia euroja etukäteen, ennen kuin näet mitään",
        "Viikkojen odotus",
        "Maksat ennen kuin tiedät, tuleeko siitä hyvä",
        "Sitoutumisaika ja pitkät sopimukset",
        "Toimisto omistaa usein kotisivusi",
      ],
    },
    us: {
      label: "",
      title: `${brand.name}`,
      items: [
        `Aloitusmaksu ${m.zero}`,
        `Ensimmäinen luonnos yleensä ${draftDays} arkipäivän kuluessa`,
        "Näet lopputuloksen ennen kuin maksat",
        "Ei sitoutumisaikaa eikä piilomaksuja",
        "Omistat kotisivut, verkkotunnuksen ja sisällön",
      ],
    },
    note: `Teemme kotisivut ilmaiseksi. Maksat ${m.website} vasta, kun sivut julkaistaan, ja sen jälkeen ${m.perMonth} ylläpidosta. ${m.vat}`,
    cta: "Pyydä ilmainen luonnos",
  },

  why: {
    eyebrow: "Miksi kotisivut",
    title: "Miksi yrityksesi tarvitsee kotisivut",
    lead: "Ihmiset tarkistavat yritykset netistä ennen kuin ostavat. Jos et löydy sieltä, he valitsevat jonkun, joka löytyy.",
    reasonsHeading: "Neljä syytä",
    items: [
      {
        title: "Asiakkaat etsivät ennen kuin soittavat",
        text: "Kun joku tarvitsee sitä, mitä tarjoat, hän aloittaa Googlesta. Ilman kotisivuja löytyvät kilpailijasi.",
      },
      {
        title: "Luotettava ensivaikutelma",
        text: "Selkeät kotisivut kertovat, että yritys on luotettava. Huono ensivaikutelma vie sinulta asiakkaita, joista et koskaan edes kuule.",
      },
      {
        title: "Vastauksia silloinkin, kun olet kiinni",
        text: "Kotisivut vastaavat tavallisimpiin kysymyksiin ja ottavat vastaan yhteydenottoja, kun sinulla on kiire tai olet kiinni.",
      },
      {
        title: "Sinä päätät itse",
        text: "Facebook ja Instagram ovat muiden omistamia, ja algoritmi päättää, kuka sinut näkee. Omilla kotisivuillasi päätät itse.",
      },
    ],
  },

  comparison: {
    title: "Ilman kotisivuja ja kotisivujen kanssa",
    without: {
      title: "Ilman kotisivuja",
      items: [
        "Asiakkaat löytävät kilpailijasi Googlesta",
        "Vaikutat vähemmän luotettavalta kuin olet",
        "Tiedot ovat hajallaan ja vaikeasti löydettävissä",
        "Menetät yhteydenotot aukioloaikojen ulkopuolella",
      ],
    },
    with: {
      title: `${brandGen} tekemien kotisivujen kanssa`,
      items: [
        "Näyt, kun asiakkaat etsivät",
        "Siisti ensivaikutelma",
        "Palvelut, hinnat ja yhteystiedot yhdessä paikassa",
        "Yhteydenottoja silloinkin, kun olet kiinni",
      ],
    },
    cta: "Pyydä ilmainen luonnos",
  },

  services: {
    title: "Tätä teemme",
    lead: "Teemme kotisivut ja pidämme ne toiminnassa myös jälkeenpäin. Sinulla on vain yksi toimittaja.",
    listLabel: "Palvelumme",
    items: [
      {
        title: "Suunnittelu",
        text: "Ulkoasu, joka sopii yrityksellesi. Kävijöiden pitää nähdä nopeasti, mitä tarjoat ja miten sinuun saa yhteyden.",
        includes: ["Ulkoasu sinun väreilläsi ja tyylilläsi", "Selkeä rakenne ja navigointi", "Toimii puhelimella, tabletilla ja tietokoneella"],
      },
      {
        title: "Toteutus",
        text: "Sivut latautuvat nopeasti ja toimivat yhtä hyvin puhelimella kuin tietokoneella.",
        includes: ["Nopea latautuminen", "Yhteydenottolomake", "Opastus sisällön päivittämiseen"],
      },
      {
        title: "Näkyvyys hakukoneissa",
        text: "Tekninen toteutus, jonka ansiosta Google ymmärtää sivusi, jotta sinut löydetään, kun ihmiset etsivät sitä, mitä tarjoat.",
        includes: ["Oikea rakenne ja metatiedot", "Kuva ja teksti, kun sivu jaetaan", "Hakukoneoptimoinnin perusteet"],
      },
      {
        title: "Ylläpito",
        text: "Pidämme kotisivut toiminnassa ja ajan tasalla ja teemme pieniä teksti- ja kuvamuutoksia enintään tunnin kuukaudessa. Suuremmat työt hinnoitellaan erikseen. Kotisivut ovat edelleen sinun.",
        includes: ["Palvelin ja ylläpito", "Tietoturvapäivitykset", "Pienet muutokset, enintään tunti kuukaudessa"],
      },
    ],
  },

  process: {
    title: "Ensimmäisestä keskustelusta valmiisiin kotisivuihin",
    lead: "Neljä vaihetta. Tiedät koko ajan, mitä on tulossa ja mitä se maksaa.",
    listLabel: "Vaiheet",
    steps: [
      {
        title: "Keskustelu",
        text: "Aloitamme keskustelemalla yrityksestäsi ja siitä, mitä kotisivujen pitäisi tehdä puolestasi.",
        you: "Kerrot yrityksestä ja siitä, mitä tarvitset.",
        we: "Kysymme ja kerromme, mitä tekisimme.",
      },
      {
        title: "Ilmainen luonnos",
        text: `Saat ensimmäisen luonnoksen kotisivuista yleensä ${draftDays} arkipäivän kuluessa. Se on ilmainen eikä sido sinua mihinkään.`,
        you: "Katsot luonnoksen ja kerrot, mitä haluat muuttaa.",
        we: "Teemme luonnoksen ja muokkaamme sitä, kunnes olet tyytyväinen.",
      },
      {
        title: "Suunnittelu ja toteutus",
        text: "Suunnittelemme ulkoasun ja rakennamme sivut. Näet työn edistyvän ja annat palautetta ennen kuin jatkamme.",
        you: "Lähetät tekstit, logon ja kuvat ja annat palautetta.",
        we: "Suunnittelemme, rakennamme ja testaamme puhelimella ja tietokoneella.",
      },
      {
        title: "Julkaisu",
        text: "Jos olet tyytyväinen, julkaisemme kotisivut. Vasta silloin maksat. Näytämme, miten päivität niitä.",
        you: "Jaat kotisivut asiakkaillesi.",
        we: "Julkaisemme, opastamme ja pidämme sivut ajan tasalla.",
      },
    ],
  },

  pricing: {
    title: "Mitä se maksaa",
    domainNote,
    lead: `Teemme kotisivut ilmaiseksi. Jos olet tyytyväinen, maksat ${m.website}, kun sivut julkaistaan, ja sen jälkeen ${m.hosting} kuukaudessa ylläpidosta. Ei sitoutumisaikaa. ${m.vat}`,
    packagesHeading: "Paketti",
    note: "Jos et ole tyytyväinen, et maksa mitään. Jos haluat jotain aivan uutta, kuten verkkokaupan, saat ensin erillisen kiinteähintaisen tarjouksen. Myymme vain yrityksille, joilla on yritystunnus.",
    faqTitle: "Kysymyksiä hinnasta",
    bundle: {
      name: "Kotisivut + ylläpito",
      badge: "Ylläpito sisältyy",
      description: "Teemme kotisivut ilmaiseksi ja huolehdimme ylläpidosta jälkeenpäin.",
      steps: [
        { price: "0", label: "kotisivujen tekemisestä", note: "Näet lopputuloksen ennen kuin maksat" },
        { price: m.websiteNumber, label: "kun sivut julkaistaan", note: "Kertamaksu, vain jos olet tyytyväinen" },
        { price: m.hostingNumber, label: "kuukaudessa", note: `Ylläpito · alle ${m.perDay} päivässä` },
      ],
      guarantee: {
        title: "Kotisivut ovat sinun",
        text: "Jos irtisanot palvelun, saat verkkotunnuksen, tekstit, kuvat ja kopion valmiista sivuista. Luovutamme ne maksutta 14 päivän kuluessa.",
      },
      featuresTitle: "Hintaan sisältyy",
      featureGroups: [
        {
          title: "Kotisivut",
          items: [`Ensimmäinen luonnos yleensä ${draftDays} arkipäivän kuluessa`, "Sinulle tehty ulkoasu sinun väreilläsi", "Toimii puhelimella, tabletilla ja tietokoneella", "Yhteydenottolomake"],
        },
        {
          title: "Ylläpito ja turvallisuus",
          items: ["Hakukoneoptimoinnin perusteet", "Palvelin ja ylläpito", "Tietoturvapäivitykset", "Pienet muutokset, enintään tunti kuukaudessa"],
        },
        {
          title: "Sinä ja me",
          items: ["Opastus sisällön päivittämiseen", "Oma yhteyshenkilö", "Omistat kotisivut, verkkotunnuksen ja sisällön", "Ei sitoutumisaikaa, irtisano milloin haluat"],
        },
      ],
      cta: "Pyydä ilmainen luonnos",
    },
    faq: [
      {
        q: "Mitä se maksaa?",
        a: `Kotisivujen tekeminen maksaa ${m.zero}. Jos olet tyytyväinen ja haluat julkaista sivut, maksat kerran ${m.website} ja sen jälkeen ${m.hosting} kuukaudessa ylläpidosta. Ei sitoutumisaikaa. ${m.vat}`,
      },
      {
        q: `Mitä kuukausimaksuun (${m.hosting}) sisältyy?`,
        a: "Palvelin, tietoturvapäivitykset ja pienet teksti- ja kuvamuutokset, enintään tunti kuukaudessa. Kerro meille, niin hoidamme asian. Suuremmat työt hinnoitellaan erikseen.",
      },
      {
        q: "Entä jos en ole tyytyväinen?",
        a: "Silloin et maksa mitään. Et sitoudu mihinkään ennen kuin itse päätät julkaista kotisivut.",
      },
      {
        q: "Kuka omistaa kotisivut?",
        a: "Sinä. Kotisivut, verkkotunnus ja sisältö ovat sinun. Me ylläpidämme sivuja puolestasi, mutta omistus pysyy sinulla, vaikka haluaisit joskus vaihtaa toimittajaa.",
      },
      {
        q: "Tuleeko jotain lisäkuluja?",
        a: `Meille ei: ${m.website}, kun sivut julkaistaan, ja ${m.hosting} kuukaudessa, siinä kaikki. ${domainNote} Jos haluat jotain aivan uutta, kuten verkkokaupan, saat ensin erillisen kiinteähintaisen tarjouksen, ja päätät itse, haluatko sen. ${m.vat}`,
      },
      {
        q: "Voinko irtisanoa palvelun?",
        a: "Kyllä, milloin tahansa. Kuukausimaksussa ei ole sitoutumisaikaa. Jos irtisanot, saat mukaasi verkkotunnuksen, tekstit, kuvat ja kopion valmiista sivuista, joita voit käyttää edelleen. Luovutamme ne maksutta 14 päivän kuluessa.",
      },
    ],
  },

  about: {
    title: `Tietoa ${brand.name}ista`,
    sectionLabel: "Keitä olemme",
    kicker: `Tietoa ${brand.name}ista`,
    heading: "Teen kotisivuja, joiden ansiosta sinut on helppo valita.",
    lead: `${brand.name} on pieni toimisto, jonka takana on yksi ihminen: minä, Senay. Suunnittelen ja rakennan jokaisen kotisivun itse, ja puhut minun kanssani koko matkan.`,
    portraitAlt: `Senay, joka pyörittää ${brand.name}ia`,
    portraitCaption: `${brand.name}in suunnittelija ja omistaja`,
    purpose: {
      kicker: `Miksi ${brand.name} on olemassa`,
      title: "Kotisivu on yrityksesi etuovi.",
      paragraphs: [
        "Ennen kuin kukaan soittaa, varaa tai poikkeaa paikalle, he ovat yleensä nähneet kotisivusi. Se on ensivaikutelma, ja sen pitäisi olla yhtä huolellinen kuin yrityksesi.",
        `Siksi nimi on ${brand.name}. Työni on rakentaa se ovi: nopea ja selkeä kotisivu, joka saa ihmiset ottamaan yhteyttä, hintaan jonka tiedät etukäteen ja ilman sitoutumista.`,
      ],
    },
    story: {
      kicker: "Kuka on takana",
      title: "Hei, olen Senay.",
      paragraphs: [
        `Perustin ${brand.name}in, koska [fyll inn: hvorfor du startet, på finsk].`,
        "[fyll inn: bakgrunnen din, på finsk.]",
        "Suunnittelen ja rakennan jokaisen kotisivun itse ensimmäisestä luonnoksesta siihen asti, kun sivu on julkaistu. Kun lähetät viestin, minä vastaan.",
      ],
      signature: "Senay",
    },
    factsTitle: "Lyhyesti",
    facts: [
      { label: "Kotipaikka", value: "[fyll inn: paikkakunta]" },
      { label: "Tausta", value: "[fyll inn: lyhyesti, på finsk]" },
      { label: "Aloitettu", value: "[fyll inn: vuosi]" },
    ],
    emailLabel: "Sähköposti",
    paragraphs: [
      `${brand.name} tekee kotisivuja yrityksille kaikkialla Pohjoismaissa suomeksi, ruotsiksi, norjaksi, tanskaksi ja englanniksi. Hyvät kotisivut latautuvat nopeasti ja kertovat selvästi, mitä tarjoat. Muuta ne harvoin tarvitsevat.`,
      `${brand.name}in omistaja Senay suunnittelee ja rakentaa jokaisen kotisivun itse. Kun teet yhteistyötä kanssamme, puhut Senayn kanssa. Kun kysyt jotain, vastauksen antaa se, joka oikeasti tekee työn.`,
    ],
    valuesHeading: "Näin toimimme",
    values: [
      { title: "Yksi yhteyshenkilö", text: "Puhut saman henkilön kanssa ensimmäisestä keskustelusta julkaisuun asti, ja sen jälkeenkin." },
      { title: "Tiedossa oleva hinta", text: `${m.zero} kotisivujen tekemisestä, ei sitoutumisaikaa eikä piilomaksuja. ${domainNote}` },
      { title: "Mitattu laatu", text: "Mittaamme kaiken tekemämme nopeuden ja saavutettavuuden ennen julkaisua." },
    ],
  },

  faqGeneral: [
    {
      q: "Eikö Facebook tai Instagram riitä?",
      a: "Sosiaalinen media toimii hyvin kotisivujen rinnalla. Et kuitenkaan omista profiilia, ja algoritmi päättää, kuka julkaisusi näkee. Moni hakee Googlesta eikä Facebookista, ja siellä he löytävät kotisivusi.",
    },
    {
      q: "En ole tekninen ihminen. Pärjäänkö?",
      a: "Pärjäät. Me hoidamme tekniset asiat. Jos haluat muuttaa jotain, teemme sen puolestasi. Se sisältyy ylläpitoon. Voit myös saada opastusta ja tehdä muutokset itse.",
    },
    {
      q: "Mitä tarvitsette minulta?",
      a: "Vähän tietoa yrityksestäsi ja siitä, mitä tarjoat, sekä logon ja kuvia, jos sinulla on niitä. Muusta sovimme yhdessä ensimmäisessä keskustelussa.",
    },
    {
      q: "Miten pääsemme alkuun?",
      a: `Lähetä viesti yhteystietosivun kautta tai sähköpostilla. Keskustelemme, ja saat ilmaisen luonnoksen yleensä ${draftDays} arkipäivän kuluessa.`,
    },
  ],

  contact: {
    title: "Ota yhteyttä",
    lead: "Kerro lyhyesti yrityksestäsi ja siitä, mitä tarvitset, niin otamme yhteyttä.",
    emailDirect: "Voit myös lähettää sähköpostia suoraan osoitteeseen",
    nextHeading: "Mitä seuraavaksi tapahtuu?",
    nextSteps: [
      { title: "Lähetät viestin", text: "Lomakkeella tai sähköpostilla. Pari lausetta riittää." },
      { title: "Otamme yhteyttä", text: "Keskustelemme siitä, mitä tarvitset. Keskustelu ei sido sinua mihinkään." },
      { title: "Saat ilmaisen luonnoksen", text: `Yleensä ${draftDays} arkipäivän kuluessa. Et maksa mitään ennen kuin haluat julkaista sivut.` },
    ],
    form: {
      company: "Yritys",
      contact: "Sähköposti tai puhelin",
      name: "Nimi",
      optional: "(vapaaehtoinen)",
      message: "Missä tarvitset apua?",
      submit: "Pyydä ilmainen luonnos",
      sending: "Lähetetään …",
      contactInvalid: "Kirjoita sähköpostiosoite (nimi@yritys.fi) tai puhelinnumero, jossa on vähintään 8 numeroa.",
      // Takk-panelet når meldingen er sendt (ContactForm): {navn} er fornavnet fra skjemaet.
      thanks: "Kiitos!",
      thanksName: "Kiitos, {navn}!",
      thanksLabel: "Näin jatketaan",
      thanksSteps: [
        "Senay ottaa yleensä yhteyttä 1 arkipäivän kuluessa",
        `Ilmainen luonnos yleensä ${draftDays} arkipäivässä`,
        "Sinä päätät, julkaistaanko sivu",
      ],
      sentMailto: "Sähköpostiohjelmasi avautuu, ja viesti on valmiiksi kirjoitettu. Se lähtee vasta, kun painat siellä Lähetä.",
      error: "Jotain meni pieleen, eikä viestiä lähetetty. Yritä uudelleen tai lähetä sähköpostia.",
      fallback: "Voit myös lähettää viestin suoraan osoitteeseen",
      copy: "Kopioi sähköpostiosoite",
      copied: "Kopioitu!",
      subject: "Yhteydenotto kotisivujen kautta",
      bodyCompany: "Yritys",
      bodyContact: "Sähköposti tai puhelin",
      bodyName: "Nimi",
      bodyMessage: "Viesti",
    },
  },

  cta: {
    title: "Pyydä ilmainen luonnos kotisivuistasi",
    lead: `Tekeminen maksaa ${m.zero}. ${m.website}, kun sivut julkaistaan, ja ${m.perMonth} ylläpidosta. Ei sitoutumisaikaa. ${m.vat}`,
    primary: "Pyydä ilmainen luonnos",
    secondary: "Katso, mitä hintaan sisältyy",
  },

  chat: {
    open: "Kysy meiltä",
    openLabel: `Avaa ${brandGen} assistentin chat`,
    close: "Sulje chat",
    title: "Kysy kotisivuista",
    subtitle: "Assistentti · vastaa heti",
    welcome: `Hei! Olen ${brandGen} assistentti. Kysy hinnasta, verkkotunnuksesta, Googlesta tai ulkoasusta, niin vastaan heti.`,
    suggestions: ["Mitä kotisivut maksavat?", "Miten näyn Googlessa?", "Tarvitsenko oman verkkotunnuksen?"],
    placeholder: "Kirjoita kysymyksesi …",
    send: "Lähetä",
    inputLabel: "Kysymyksesi",
    suggestionsLabel: "Kysymysehdotuksia",
    thinking: "Kirjoittaa …",
    disclaimer: "Automaattiset vastaukset. Ota yhteyttä, niin saat tarkan tarjouksen.",
    contact: "Puhu ihmisen kanssa",
    assistantLabel: "Assistentti",
    youLabel: "Sinä",
  },

  // TODO: luetaan läpi ja muokataan ennen julkaisua.
  privacy: {
    title: "Näin käsittelemme tietojasi",
    sections: [
      {
        title: "Rekisterinpitäjä",
        text: `${brand.name} on rekisterinpitäjä tämän sivuston henkilötietojen käsittelyssä. Tavoitat meidät sivun alalaidassa olevasta sähköpostiosoitteesta.`,
      },
      {
        title: "Mitä tietoja keräämme",
        text: "Kun otat meihin yhteyttä, saamme yrityksen nimen, sähköpostiosoitteesi tai puhelinnumerosi sekä nimesi ja viestisi, jos annat ne. Käytämme tietoja vain vastataksemme yhteydenottoosi ja mahdollisen toimeksiannon hoitamiseen.",
      },
      {
        title: "Miten lomake toimii",
        text: "Yhteydenottolomakkeen viestit tulevat meille sähköpostina Formspree-palvelun kautta tai oman sähköpostiohjelmasi kautta. Sivusto ei tallenna niitä.",
      },
      {
        title: "Chat-assistentti",
        text: "Chat-assistentti antaa automaattisia vastauksia ja toimii vain selaimessasi. Kirjoittamaasi ei lähetetä meille tai muille eikä sitä tallenneta. Keskustelu katoaa, kun suljet sivun tai lataat sen uudelleen.",
      },
      {
        title: "Evästeet",
        text: "Sivusto ei käytä evästeitä seurantaan tai mainontaan.",
      },
      {
        title: "Kuinka kauan säilytämme tietoja",
        text: "Säilytämme sähköpostit niin kauan kuin on tarpeen sinulle vastaamiseksi ja mahdollisen toimeksiannon hoitamiseksi, ja poistamme ne, kun niitä ei enää tarvita.",
      },
      {
        title: "Oikeutesi",
        text: "Voit pyytää saada nähdä, korjata tai poistaa sinusta tallennetut tiedot. Jos katsot, että käsittelemme tietojasi vastoin säännöksiä, voit tehdä valituksen tietosuojavaltuutetun toimistolle tai Norjan tietosuojaviranomaiselle (Datatilsynet).",
      },
      {
        title: "Nimi esikatselussa",
        text: "Jos kirjoitat yrityksesi nimen etusivun esikatseluun, se tallennetaan vain selaimeesi siihen asti, kunnes suljet välilehden, jotta voimme näyttää sen uudelleen alempana ja täyttää yhteydenottolomakkeen. Sitä ei lähetetä meille.",
      },
    ],
  },

  notFound: {
    title: "Sivua ei löydy",
    text: "Linkki voi olla virheellinen, tai sivu on siirretty.",
    back: "Etusivulle",
  },
};
