// Chatassistenten på dansk: svar, opfølgende spørgsmål og danske nøgleord per emne.
// Emnerne og reglerne står i chat-knowledge.ts. Lov aldrig noget her, som ikke står på hjemmesiden.
// TODO: læses igennem af en person med dansk som modersmål før lancering.

import type { LocalTopic, TopicId } from "./chat-knowledge";
import { da } from "./da";
import { demos } from "./demos";
import { draftDays, money, site } from "./shared";

const m = money("da");
const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

export const chatDa: Record<TopicId, LocalTopic> = {
  fallback: {
    answer: "Det er jeg ikke sikker på, og jeg vil ikke gætte. Send os en besked, så svarer et menneske dig. Du kan også spørge mig om pris, domæne, Google, design eller hvordan vi arbejder.",
    followUps: ["Hvad koster en hjemmeside?", "Hvordan bliver jeg synlig på Google?", "Hvordan foregår det?"],
  },
  why: {
    strong: ["hvorfor hjemmeside", "flere kunder", "nye kunder", "har jeg brug for en hjemmeside", "værd", "betaler sig"],
    weak: ["hvorfor", "nødvendigt"],
    answer: "Folk tjekker virksomheder online, før de handler. Er du der ikke, vælger de ofte en, der er. Med en hjemmeside finder kunderne dig, og de kan kontakte dig, også når du har lukket.",
  },
  social: {
    strong: ["sociale medier"],
    answer: da.faqGeneral[0].a,
  },
  domain: {
    strong: ["domæne", "domænet", "domæner", "webadresse"],
    weak: ["købe", "adresse", "registrere", "koste", "eget", "egen", "brug for"],
    answer: "Domænet er hjemmesidens adresse, for eksempel ditfirma.dk. Du køber og betaler det selv hos en domæneudbyder, som regel for et mindre årligt beløb. Så ejer du selv domænet. Vi sætter det op for dig gratis, og har du ikke et endnu, hjælper vi dig med at vælge og købe det.",
    followUps: ["Hvad er hosting?", "Kan jeg få e-mail på domænet?"],
  },
  businessEmail: {
    strong: ["e-mail på domænet", "mail på domænet", "mailadresse", "e-mailadresse", "firmamail"],
    answer: "En e-mailadresse på dit eget domæne (som info@ditfirma.dk) ser mere professionel ud end en Gmail-adresse. Den sættes som regel op hos domæneudbyderen eller en mailtjeneste. Spørg os, så ser vi på, hvad der passer til dig.",
  },
  hosting: {
    strong: ["webhotel", "servere", "oppetid", "nede"],
    answer: `Hosting er der, hvor hjemmesiden «bor» på internettet, så alle kan få adgang til den. Hos os er hosting og drift inkluderet i ${m.hosting} om måneden. Du behøver ikke tænke på det. ${m.vat}`,
  },
  https: {
    strong: ["certifikat", "hængelås", "ikke sikker"],
    answer: "https (hængelåsen i adresselinjen) betyder, at forbindelsen er krypteret. Uden det markerer browseren siden som «ikke sikker», og det skræmmer besøgende væk. Hos os er det en del af hostingen og driften.",
  },
  seo: {
    strong: ["søgemaskine", "søgemaskineoptimering", "placering", "synlig", "synlighed", "søgeresultat", "toppen af google"],
    weak: ["finde", "fundet", "søg", "søge"],
    answer: "For at blive fundet på Google skal du have en hurtig hjemmeside med den rigtige struktur, gode overskrifter og tekst, der bruger de ord, dine kunder søger på, for eksempel «frisør» og navnet på din by. Grundlæggende søgemaskineoptimering er inkluderet hos os. Opret også en gratis Google-virksomhedsprofil, og bed tilfredse kunder om anmeldelser.",
    followUps: ["Hvad er en Google-virksomhedsprofil?", "Hvor hurtig skal hjemmesiden være?"],
  },
  businessProfile: {
    strong: ["virksomhedsprofil", "google virksomhed", "anmeldelser"],
    answer: "En Google-virksomhedsprofil er gratis og gør, at du dukker op i Google Maps og i lokale søgninger, med adresse, åbningstider og anmeldelser. Link til din hjemmeside fra profilen. Så finder folk i nærheden dig lettere.",
  },
  mobile: {
    strong: ["mobilen", "mobilvenlig", "tablet"],
    answer: "De fleste besøger hjemmesider på mobilen, så siden skal virke lige så godt der som på computeren. Alle de hjemmesider, vi laver, er tilpasset mobil, tablet og computer.",
  },
  speed: {
    strong: ["hastighed", "hurtig", "langsom", "indlæsningstid", "indlæser", "ydeevne", "hurtig hjemmeside"],
    answer: "En hjemmeside bør indlæses på et par sekunder, ellers går mange videre, og Google placerer hurtige sider højere. Små billeder, enkel kode og god hosting gør meget. Hurtig indlæsning er en del af det, vi leverer.",
  },
  security: {
    strong: ["sikkerhed", "sikker", "hacket", "tryg", "trygt", "sikkerhedskopi"],
    answer: "En hjemmeside skal holdes opdateret for at være sikker. Forældede systemer er den mest almindelige vej ind for angribere. Sikkerhedsopdateringer er inkluderet i driften hos os.",
  },
  accessibility: {
    strong: ["tilgængelighed", "tilgængelig", "skærmlæser", "svagtseende"],
    answer: "Tilgængelighed betyder, at alle kan bruge hjemmesiden, også med skærmlæser, tastatur eller nedsat syn. Det handler om god kontrast, tydelig struktur og tekst til billeder. Vi tester tilgængeligheden på alt, hvad vi laver.",
  },
  content: {
    strong: ["tekster", "billeder", "billede", "fotograf", "foto"],
    weak: ["skrive"],
    answer: "Gode billeder og korte, tydelige tekster sælger bedst. Fortæl, hvad du tilbyder, hvem det er til, og hvordan man kontakter dig. Har du egne billeder og logo, bruger vi dem, ellers finder vi ud af det sammen i den første samtale.",
  },
  brand: {
    strong: ["logo", "logoet", "visuel identitet", "farver", "farverne", "skrifttype"],
    answer: "Hjemmesiden får et design i dine farver og din stil. Har du allerede logo og farver, bygger vi videre på dem. Har du brug for noget nyt, som et logo, så spørg os, hvad der er muligt.",
  },
  design: {
    strong: ["designet", "udseende", "skabelon", "skabeloner"],
    weak: ["pæn", "flot", "moderne"],
    answer: "Vi laver designet til dig, i dine farver. Vi bruger ikke færdige skabeloner. De besøgende skal hurtigt kunne se, hvad du tilbyder, og hvordan de kontakter dig.",
  },
  privacy: {
    strong: ["privatliv", "persondata", "personoplysninger", "privatlivspolitik"],
    answer: "Hjemmesider, der indsamler personoplysninger, for eksempel via en formular, bør have en privatlivspolitik. Bruger du cookies til sporing eller annoncer, skal de besøgende give samtykke. Spørg os, hvis du er i tvivl om, hvad der gælder for din side.",
  },
  analytics: {
    strong: ["statistik", "besøgende", "trafik", "besøgstal"],
    answer: "Besøgsstatistik viser, hvor mange der besøger hjemmesiden, og hvad de kigger på. Der findes privatlivsvenlige værktøjer, der ikke kræver cookies. Sig til, hvis du vil have det på din side.",
  },
  booking: {
    strong: ["tidsbestilling", "bestille tid", "bordbestilling", "kontaktformular", "formular"],
    answer: "Kontaktformular er inkluderet. Har du brug for tidsbestilling eller bordbestilling, kan vi ofte koble den løsning på, du bruger i dag. Fortæl os, hvad du bruger, så finder vi ud af det.",
  },
  languages: {
    strong: ["sprog", "engelsk", "dansk", "flersproget", "oversætte", "oversættelse"],
    answer: "En hjemmeside kan sagtens have flere sprog. Denne findes på dansk, norsk, svensk, finsk og engelsk. Ønsker du flere sprog på din side, så sig til, så tager vi det med i forslaget.",
  },
  diy: {
    strong: ["lave selv", "gøre det selv", "bygge selv", "bureau", "bureauer", "webbureau"],
    weak: ["forskel", "forskellen", "andre"],
    answer: `Du kan lave en hjemmeside selv med Wix eller WordPress, men det tager tid, og du skal selv holde den opdateret og synlig. Bureauer tager ofte mange tusinde kroner, før du har set noget. Hos os koster det ${m.zero} at få den lavet, ${m.website}, når den går live, og ${m.hosting} om måneden, og vi tager os af driften. ${m.vat}`,
  },
  monthly: {
    strong: ["måned", "månedlig", "md", "vedligeholdelse", "abonnement", String(m.hostingAmount)],
    answer: `For ${m.hosting} om måneden får du hosting, sikkerhedsopdateringer og små ændringer i tekst og billeder, op til 1 time om måneden. Du siger til, så ordner vi det. Større opgaver prissættes separat. Det er under ${m.perDay} om dagen, og der er ingen binding. ${m.vat}`,
    followUps: ["Kan jeg opsige?", "Kan jeg selv ændre hjemmesiden?", "Hvad er inkluderet?"],
  },
  price: {
    strong: ["koste", "koster", "omkostning", "omkostninger", "betale", "billig", "billigt", "dyr", "dyrt", String(m.websiteAmount)],
    weak: ["kroner", "penge"],
    answer: `Det koster ${m.zero} at få lavet hjemmesiden, og du ser resultatet, før du betaler noget. Er du tilfreds, betaler du ${m.website} én gang, når den går live, og derefter ${m.hosting} om måneden for drift og vedligeholdelse. Ingen binding. ${m.vat}`,
    followUps: ["Hvad er inkluderet?", `Hvad får jeg for ${m.hosting} om måneden?`, "Kan jeg opsige?"],
  },
  included: {
    strong: ["inkluderet", "inkluderer", "indeholder", "hvad får jeg", "pakken", "pakke"],
    answer: `Det er inkluderet i pakken:\n${list(da.pricing.bundle.featureGroups.flatMap((g) => g.items))}`,
    followUps: ["Hvad koster det?", "Hvor lang tid tager det?"],
  },
  lockIn: {
    strong: ["binding", "bindingsperiode", "bundet", "opsigelse", "opsige", "kontrakt", "aftale"],
    answer: "Der er ingen binding. Du kan opsige månedsprisen, når du vil, og hjemmesiden er stadig din.",
  },
  ownership: {
    strong: ["ejer", "eje", "ejerskab", "skifte leverandør", "flytte hjemmesiden"],
    answer: "Du ejer hjemmesiden, domænet og indholdet. Vi driver den for dig, men ejerskabet bliver altid hos dig. Hvis du opsiger, tager du domænet, teksterne, billederne og en kopi af den færdige side med dig, som du kan bruge videre. Vi overdrager den gratis inden for 14 dage.",
  },
  notHappy: {
    strong: ["tilfreds", "utilfreds", "fortryde", "kan ikke lide", "garanti"],
    weak: ["lide"],
    answer: "Bliver du ikke tilfreds, betaler du ingenting. Du er ikke forpligtet til noget, før du selv vælger at sætte hjemmesiden live.",
  },
  shop: {
    strong: ["webshop", "netbutik", "e-handel", "nethandel", "sælge online"],
    weak: ["sælge", "betaling"],
    answer: "Ønsker du noget helt nyt, som en webshop, får du først et separat tilbud til fast pris, og du bestemmer selv, om du vil have det. Send os en besked om, hvad du har brug for.",
  },
  time: {
    strong: ["hvor lang tid", "hvor hurtigt", "leveringstid", "færdig", "levering"],
    weak: ["tid", "dage", "uger"],
    answer: `Du får et første udkast, som regel inden for ${draftDays} arbejdsdage, gratis. Så justerer vi, til du er tilfreds. Resten afhænger af, hvor hurtigt vi får tekst og billeder fra dig.`,
  },
  process: {
    strong: ["forløb", "forløbet", "trin", "hvordan foregår", "hvordan fungerer"],
    answer: `Sådan foregår det:\n${da.process.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join("\n")}`,
    followUps: ["Hvad har I brug for fra mig?", "Hvad koster det?"],
  },
  needFromMe: {
    strong: ["brug for fra mig", "fra mig", "forberede", "materiale"],
    answer: da.faqGeneral[2].a,
  },
  changes: {
    strong: ["ændre", "ændring", "ændringer", "opdatere", "opdatering", "redigere", "oplæring"],
    weak: ["selv", "teknisk"],
    answer: "Små ændringer i tekst og billeder laver vi for dig, op til 1 time om måneden. Det er inkluderet i driften, og større opgaver prissættes separat. Du får også oplæring, så du kan opdatere indholdet selv, hvis du vil. Du behøver ikke være teknisk.",
  },
  start: {
    strong: ["komme i gang", "i gang", "starte", "bestille", "kontakte", "ringe", "telefon", "tilbud", "møde", "mail"],
    answer: `Send en besked via kontaktsiden eller en mail til ${site.email}. Vi tager en snak, og som regel inden for ${draftDays} arbejdsdage får du et gratis udkast.`,
  },
  demos: {
    strong: ["eksempel", "eksempler", "referencer", "tidligere arbejde", "branche", "brancher", ...demos.map((d) => d.label.da)],
    answer: `Vi har eksempelsider til ${demos.length} brancher, blandt andet frisør, café, elektriker, tømrer og bogføring. Se, hvordan en hjemmeside til din branche kan se ud. Virksomhederne er opdigtede. Ingen af dem er kunder.`,
  },
  services: {
    strong: ["ydelser", "ydelse", "hvad laver i", "hvad tilbyder i"],
    answer: `Vi tager hele opgaven:\n${list(da.services.items.map((s) => `${s.title}: ${s.text}`))}`,
  },
  about: {
    strong: ["hvem er i", "om jer"],
    answer: da.about.paragraphs.join(" "),
  },
  greeting: {
    strong: ["hej", "hejsa", "goddag", "god morgen"],
    answer: "Hej! Hvad vil du gerne vide? Jeg kan svare på det meste om hjemmesider, og om hvad vi tilbyder.",
    followUps: ["Hvad koster en hjemmeside?", "Hvad er inkluderet?", "Har jeg brug for mit eget domæne?"],
  },
  thanks: {
    strong: ["tak", "tusind tak", "mange tak"],
    weak: ["super", "perfekt"],
    answer: "Selv tak! Er der mere, du vil vide, så spørg bare. Vil du i gang, er kontaktsiden næste skridt.",
  },
  human: {
    strong: ["menneske", "rigtig person", "tale med nogen"],
    answer: `Jeg er en automatisk assistent med færdige svar om hjemmesider og om ${site.name}, ikke et menneske. Vil du tale med en rigtig person, så send en besked via kontaktsiden, så svarer vi selv.`,
  },
};
