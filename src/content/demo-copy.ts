// Den faste teksten i eksempelsidene (menyen, knappene, skjemaet, prosessen …) på alle språk.
// Liten nok til at klienten kan få teksten for ett språk som props (demoCopy). Svensk, dansk og
// finsk er skjult og skal leses av en morsmålsleser før de vises (TODO).

import type { Lang } from "@/lib/routes";
import type { DemoGroup } from "./demo-groups";

/** Strekikonene i fordelsraden (tegnes i src/components/demo/kit.tsx). */
export type PerkIcon = "calendar" | "sparkle" | "pin" | "clock" | "shield" | "leaf" | "bag" | "clipboard" | "tag" | "chat" | "user" | "gift";
export type Perk = [PerkIcon, string];
type Step = [title: string, text: string];

export type DemoCopy = {
  nav: { services: string; about: string; contact: string };
  seeServices: string;
  seeMenu: string;
  hours: string;
  open: string;
  servicesTitle: string;
  servicesKicker: string;
  menuTitle: string;
  menuKicker: string;
  aboutTitle: string;
  welcome: string;
  call: string;
  contactTitle: string;
  contactLead: string;
  bookLead: string;
  form: {
    topic: string;
    treatment: string;
    when: string;
    times: [string, string, string];
    name: string;
    namePlaceholder: string;
    message: string;
    messagePlaceholder: string;
    note: string;
  };
  process: { title: string; trades: Step[]; services: Step[] };
  catalogue: { title: string; ask: string };
  footer: { services: string; hours: string; pages: string; top: string };
  perks: Record<DemoGroup, Perk[]>;
};

const copy: Record<Lang, DemoCopy> = {
  no: {
    nav: { services: "Tjenester", about: "Om oss", contact: "Kontakt" },
    seeServices: "Se våre tjenester",
    seeMenu: "Se menyen",
    hours: "Åpningstider",
    open: "Åpent",
    servicesTitle: "Tjenester og priser",
    servicesKicker: "Det vi gjør",
    menuTitle: "Meny",
    menuKicker: "Fra kjøkkenet",
    aboutTitle: "Om oss",
    welcome: "Velkommen til",
    call: "Ring oss",
    contactTitle: "Kontakt oss",
    contactLead: "Skriv kort hva du trenger, så svarer vi innen én arbeidsdag.",
    bookLead: "Velg behandling og når det passer, så bekrefter vi timen.",
    form: {
      topic: "Hva gjelder det?",
      treatment: "Behandling",
      when: "Når passer det?",
      times: ["Formiddag", "Ettermiddag", "Kveld"],
      name: "Navn",
      namePlaceholder: "Ditt navn",
      message: "Melding",
      messagePlaceholder: "Fortell kort hva du trenger",
      note: "Eksempel: dette skjemaet sender ingenting.",
    },
    process: {
      title: "Slik jobber vi",
      trades: [
        ["Befaring", "Vi kommer og ser på jobben, uten at det koster noe."],
        ["Fast pris", "Du får prisen skriftlig før vi begynner."],
        ["Jobben", "Vi gjør det vi avtalte, når vi avtalte."],
        ["Ryddet", "Vi rydder etter oss og går gjennom alt med deg."],
      ],
      services: [
        ["Første samtale", "Vi hører hva du trenger. Det koster ingenting."],
        ["Pris før vi starter", "Du vet hva det koster før vi begynner."],
        ["Vi gjør jobben", "Grundig, og forklart uten faguttrykk."],
        ["Fast kontakt", "Du har én person å spørre underveis."],
      ],
    },
    catalogue: { title: "I butikken nå", ask: "Spør om varen" },
    footer: { services: "Tjenester", hours: "Åpningstider", pages: "Snarveier", top: "Til toppen" },
    perks: {
      beauty: [["calendar", "Book time på nett"], ["gift", "Gavekort"], ["tag", "Betal med Vipps"], ["pin", "Sentralt i byen"]],
      health: [["clock", "Kort ventetid"], ["calendar", "Book time på nett"], ["shield", "Utdannede fagfolk"], ["pin", "Parkering ved døren"]],
      food: [["leaf", "Ferske råvarer"], ["bag", "Takeaway"], ["clipboard", "Allergener merket i menyen"], ["pin", "Sentralt i byen"]],
      trades: [["clipboard", "Gratis befaring"], ["tag", "Fast pris"], ["shield", "Sertifiserte fagfolk"], ["clock", "Svar innen én dag"]],
      services: [["user", "Fast kontaktperson"], ["tag", "Pris før vi starter"], ["clock", "Svar innen én dag"], ["chat", "Forklart uten faguttrykk"]],
      retail: [["sparkle", "Nyheter hver uke"], ["gift", "Gavekort"], ["bag", "Bytterett i 30 dager"], ["pin", "Sentralt i byen"]],
    },
  },
  en: {
    nav: { services: "Services", about: "About", contact: "Contact" },
    seeServices: "See our services",
    seeMenu: "See the menu",
    hours: "Opening hours",
    open: "Open",
    servicesTitle: "Services and prices",
    servicesKicker: "What we do",
    menuTitle: "Menu",
    menuKicker: "From the kitchen",
    aboutTitle: "About us",
    welcome: "Welcome to",
    call: "Call us",
    contactTitle: "Get in touch",
    contactLead: "Tell us briefly what you need, and we'll reply within one working day.",
    bookLead: "Choose a treatment and a time that suits you, and we'll confirm.",
    form: {
      topic: "What is it about?",
      treatment: "Treatment",
      when: "When suits you?",
      times: ["Morning", "Afternoon", "Evening"],
      name: "Name",
      namePlaceholder: "Your name",
      message: "Message",
      messagePlaceholder: "Tell us briefly what you need",
      note: "Example: this form doesn't send anything.",
    },
    process: {
      title: "How we work",
      trades: [
        ["Survey", "We come and look at the job, free of charge."],
        ["Fixed price", "You get the price in writing before we start."],
        ["The job", "We do what we agreed, when we agreed."],
        ["Tidied up", "We clean up after ourselves and go through it all with you."],
      ],
      services: [
        ["First talk", "We listen to what you need. It costs nothing."],
        ["Price first", "You know the cost before we begin."],
        ["We do the work", "Thoroughly, and explained without jargon."],
        ["One contact", "You have one person to ask along the way."],
      ],
    },
    catalogue: { title: "In the shop now", ask: "Ask about it" },
    footer: { services: "Services", hours: "Opening hours", pages: "Shortcuts", top: "Back to top" },
    perks: {
      beauty: [["calendar", "Book online"], ["gift", "Gift cards"], ["tag", "Pay with Vipps"], ["pin", "Central location"]],
      health: [["clock", "Short waiting time"], ["calendar", "Book online"], ["shield", "Qualified professionals"], ["pin", "Parking by the door"]],
      food: [["leaf", "Fresh ingredients"], ["bag", "Takeaway"], ["clipboard", "Allergens marked on the menu"], ["pin", "Central location"]],
      trades: [["clipboard", "Free survey"], ["tag", "Fixed price"], ["shield", "Certified tradespeople"], ["clock", "Reply within one day"]],
      services: [["user", "One regular contact"], ["tag", "Price before we start"], ["clock", "Reply within one day"], ["chat", "Explained without jargon"]],
      retail: [["sparkle", "New arrivals every week"], ["gift", "Gift cards"], ["bag", "30-day returns"], ["pin", "Central location"]],
    },
  },
  sv: {
    nav: { services: "Tjänster", about: "Om oss", contact: "Kontakt" },
    seeServices: "Se våra tjänster",
    seeMenu: "Se menyn",
    hours: "Öppettider",
    open: "Öppet",
    servicesTitle: "Tjänster och priser",
    servicesKicker: "Det vi gör",
    menuTitle: "Meny",
    menuKicker: "Från köket",
    aboutTitle: "Om oss",
    welcome: "Välkommen till",
    call: "Ring oss",
    contactTitle: "Kontakta oss",
    contactLead: "Skriv kort vad du behöver, så svarar vi inom en arbetsdag.",
    bookLead: "Välj behandling och när det passar, så bekräftar vi tiden.",
    form: {
      topic: "Vad gäller det?",
      treatment: "Behandling",
      when: "När passar det?",
      times: ["Förmiddag", "Eftermiddag", "Kväll"],
      name: "Namn",
      namePlaceholder: "Ditt namn",
      message: "Meddelande",
      messagePlaceholder: "Berätta kort vad du behöver",
      note: "Exempel: formuläret skickar ingenting.",
    },
    process: {
      title: "Så arbetar vi",
      trades: [
        ["Hembesök", "Vi kommer och tittar på jobbet, utan kostnad."],
        ["Fast pris", "Du får priset skriftligt innan vi börjar."],
        ["Jobbet", "Vi gör det vi kom överens om, när vi kom överens om."],
        ["Städat", "Vi städar efter oss och går igenom allt med dig."],
      ],
      services: [
        ["Första samtalet", "Vi lyssnar på vad du behöver. Det kostar ingenting."],
        ["Pris innan vi börjar", "Du vet vad det kostar innan vi sätter igång."],
        ["Vi gör jobbet", "Noggrant, och förklarat utan facktermer."],
        ["Fast kontakt", "Du har en person att fråga under tiden."],
      ],
    },
    catalogue: { title: "I butiken nu", ask: "Fråga om varan" },
    footer: { services: "Tjänster", hours: "Öppettider", pages: "Genvägar", top: "Till toppen" },
    perks: {
      beauty: [["calendar", "Boka tid på nätet"], ["gift", "Presentkort"], ["tag", "Betala med Swish"], ["pin", "Centralt läge"]],
      health: [["clock", "Kort väntetid"], ["calendar", "Boka tid på nätet"], ["shield", "Utbildad personal"], ["pin", "Parkering vid dörren"]],
      food: [["leaf", "Färska råvaror"], ["bag", "Take away"], ["clipboard", "Allergener märkta i menyn"], ["pin", "Centralt läge"]],
      trades: [["clipboard", "Kostnadsfritt hembesök"], ["tag", "Fast pris"], ["shield", "Certifierade hantverkare"], ["clock", "Svar inom en dag"]],
      services: [["user", "Fast kontaktperson"], ["tag", "Pris innan vi börjar"], ["clock", "Svar inom en dag"], ["chat", "Förklarat utan facktermer"]],
      retail: [["sparkle", "Nyheter varje vecka"], ["gift", "Presentkort"], ["bag", "30 dagars öppet köp"], ["pin", "Centralt läge"]],
    },
  },
  da: {
    nav: { services: "Ydelser", about: "Om os", contact: "Kontakt" },
    seeServices: "Se vores ydelser",
    seeMenu: "Se menuen",
    hours: "Åbningstider",
    open: "Åbent",
    servicesTitle: "Ydelser og priser",
    servicesKicker: "Det vi laver",
    menuTitle: "Menu",
    menuKicker: "Fra køkkenet",
    aboutTitle: "Om os",
    welcome: "Velkommen til",
    call: "Ring til os",
    contactTitle: "Kontakt os",
    contactLead: "Skriv kort, hvad du har brug for, så svarer vi inden for en arbejdsdag.",
    bookLead: "Vælg behandling, og hvornår det passer, så bekræfter vi tiden.",
    form: {
      topic: "Hvad drejer det sig om?",
      treatment: "Behandling",
      when: "Hvornår passer det?",
      times: ["Formiddag", "Eftermiddag", "Aften"],
      name: "Navn",
      namePlaceholder: "Dit navn",
      message: "Besked",
      messagePlaceholder: "Fortæl kort, hvad du har brug for",
      note: "Eksempel: formularen sender ikke noget.",
    },
    process: {
      title: "Sådan arbejder vi",
      trades: [
        ["Besigtigelse", "Vi kommer og ser på opgaven, uden at det koster noget."],
        ["Fast pris", "Du får prisen skriftligt, før vi går i gang."],
        ["Opgaven", "Vi gør det, vi aftalte, når vi aftalte det."],
        ["Ryddet op", "Vi rydder op efter os og gennemgår det hele med dig."],
      ],
      services: [
        ["Første samtale", "Vi hører, hvad du har brug for. Det koster ikke noget."],
        ["Pris før start", "Du kender prisen, før vi går i gang."],
        ["Vi gør arbejdet", "Grundigt og forklaret uden fagudtryk."],
        ["Fast kontakt", "Du har én person at spørge undervejs."],
      ],
    },
    catalogue: { title: "I butikken nu", ask: "Spørg om varen" },
    footer: { services: "Ydelser", hours: "Åbningstider", pages: "Genveje", top: "Til toppen" },
    perks: {
      beauty: [["calendar", "Book tid online"], ["gift", "Gavekort"], ["tag", "Betal med MobilePay"], ["pin", "Centralt i byen"]],
      health: [["clock", "Kort ventetid"], ["calendar", "Book tid online"], ["shield", "Uddannet personale"], ["pin", "Parkering ved døren"]],
      food: [["leaf", "Friske råvarer"], ["bag", "Takeaway"], ["clipboard", "Allergener markeret på menuen"], ["pin", "Centralt i byen"]],
      trades: [["clipboard", "Gratis besigtigelse"], ["tag", "Fast pris"], ["shield", "Autoriserede håndværkere"], ["clock", "Svar inden for en dag"]],
      services: [["user", "Fast kontaktperson"], ["tag", "Pris, før vi går i gang"], ["clock", "Svar inden for en dag"], ["chat", "Forklaret uden fagudtryk"]],
      retail: [["sparkle", "Nyheder hver uge"], ["gift", "Gavekort"], ["bag", "30 dages returret"], ["pin", "Centralt i byen"]],
    },
  },
  fi: {
    nav: { services: "Palvelut", about: "Meistä", contact: "Yhteystiedot" },
    seeServices: "Katso palvelumme",
    seeMenu: "Katso ruokalista",
    hours: "Aukioloajat",
    open: "Avoinna",
    servicesTitle: "Palvelut ja hinnat",
    servicesKicker: "Mitä teemme",
    menuTitle: "Ruokalista",
    menuKicker: "Keittiöstä",
    aboutTitle: "Meistä",
    welcome: "Tervetuloa:",
    call: "Soita meille",
    contactTitle: "Ota yhteyttä",
    contactLead: "Kerro lyhyesti, mitä tarvitset, niin vastaamme yhden työpäivän kuluessa.",
    bookLead: "Valitse hoito ja sinulle sopiva aika, niin vahvistamme ajan.",
    form: {
      topic: "Mitä asia koskee?",
      treatment: "Hoito",
      when: "Milloin sinulle sopii?",
      times: ["Aamupäivä", "Iltapäivä", "Ilta"],
      name: "Nimi",
      namePlaceholder: "Nimesi",
      message: "Viesti",
      messagePlaceholder: "Kerro lyhyesti, mitä tarvitset",
      note: "Esimerkki: lomake ei lähetä mitään.",
    },
    process: {
      title: "Näin työskentelemme",
      trades: [
        ["Kartoitus", "Tulemme katsomaan työn maksutta."],
        ["Kiinteä hinta", "Saat hinnan kirjallisena ennen aloitusta."],
        ["Työ", "Teemme sen, mistä sovittiin, silloin kun sovittiin."],
        ["Siivottu", "Siivoamme jälkemme ja käymme kaiken läpi kanssasi."],
      ],
      services: [
        ["Ensimmäinen keskustelu", "Kuuntelemme, mitä tarvitset. Se ei maksa mitään."],
        ["Hinta ensin", "Tiedät hinnan ennen kuin aloitamme."],
        ["Teemme työn", "Huolellisesti ja selitettynä ilman ammattisanastoa."],
        ["Oma yhteyshenkilö", "Sinulla on yksi ihminen, jolta kysyä."],
      ],
    },
    catalogue: { title: "Kaupassa nyt", ask: "Kysy tuotteesta" },
    footer: { services: "Palvelut", hours: "Aukioloajat", pages: "Oikopolut", top: "Alkuun" },
    perks: {
      beauty: [["calendar", "Ajanvaraus netissä"], ["gift", "Lahjakortit"], ["tag", "Maksa MobilePaylla"], ["pin", "Keskeisellä paikalla"]],
      health: [["clock", "Lyhyt jonotusaika"], ["calendar", "Ajanvaraus netissä"], ["shield", "Koulutetut ammattilaiset"], ["pin", "Pysäköinti oven edessä"]],
      food: [["leaf", "Tuoreet raaka-aineet"], ["bag", "Noutoruoka"], ["clipboard", "Allergeenit merkitty listaan"], ["pin", "Keskeisellä paikalla"]],
      trades: [["clipboard", "Maksuton kartoitus"], ["tag", "Kiinteä hinta"], ["shield", "Pätevät ammattilaiset"], ["clock", "Vastaus päivän sisällä"]],
      services: [["user", "Oma yhteyshenkilö"], ["tag", "Hinta ennen aloitusta"], ["clock", "Vastaus päivän sisällä"], ["chat", "Selitetty ilman ammattisanastoa"]],
      retail: [["sparkle", "Uutuuksia joka viikko"], ["gift", "Lahjakortit"], ["bag", "30 päivän palautusoikeus"], ["pin", "Keskeisellä paikalla"]],
    },
  },
};

/** Den faste teksten for ett språk. */
export function demoCopy(lang: Lang): DemoCopy {
  return copy[lang];
}
