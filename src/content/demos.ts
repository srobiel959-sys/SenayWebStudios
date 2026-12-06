// Eksempelnettsider for demo-galleriet. ALLE bedriftene er oppdiktet.
// Denne filen har det norske innholdet. Teksten på de andre språkene ligger i demos.<språk>.ts,
// og localizeDemo() slår dem sammen når siden vises på det språket.

import type { Lang } from "@/lib/routes";
import { demoPhotos } from "./demo-photos";
import type { Backdrop, DemoGroup, DemoService, DemoTheme, DemoView, Display, Template } from "./demo-groups";
import { demoDa } from "./demos.da";
import { demoEn } from "./demos.en";
import { demoFi } from "./demos.fi";
import { demoSv } from "./demos.sv";

// Typene og gruppene ligger i demo-groups.ts, så klienten kan bruke dem uten å laste denne filen.
export { demoGroups } from "./demo-groups";
export type { DemoGroup, DemoTheme, DemoView } from "./demo-groups";

export type Demo = {
  slug: string;
  group: DemoGroup;
  /** Bransjen på hvert språk («Frisør», «Hair salon» …). */
  label: Record<Lang, string>;
  name: string;
  tagline: string;
  title: string;
  text: string;
  cta: string;
  services: DemoService[];
  about: string;
  hours: string[];
  /** Malen (se docs/design-retning.md og src/components/demo/heroes/). */
  template: Template;
  /** Visningsskriften til overskriftene (src/components/demo/fonts.ts). */
  display: Display;
  /** Fokuspunktet i toppbildet (CSS object-position). Standard er midten. */
  focus?: string;
  /** Den levende bakgrunnen i toppen, hvis den skal være en annen enn malens (eller "none"). */
  backdrop?: Backdrop | "none";
  theme: DemoTheme;
};

// Paletter som gjenbrukes, så demoene ser gjennomarbeidet ut.
const t = {
  blush: { bg: "#FBF6F3", fg: "#2B1E1C", muted: "#6E5A55", primary: "#AA5F4A", onPrimary: "#FFFFFF", soft: "#F3E7E1", accent: "#D9A48F" },
  charcoal: { bg: "#F4F2EE", fg: "#1A1A1A", muted: "#555555", primary: "#1A1A1A", onPrimary: "#F4F2EE", soft: "#E7E3DC", accent: "#B08D57" },
  lilac: { bg: "#F8F6FB", fg: "#27213A", muted: "#5F5873", primary: "#6D5BA8", onPrimary: "#FFFFFF", soft: "#ECE7F6", accent: "#B7A8E0" },
  sage: { bg: "#F5F7F2", fg: "#1F2A22", muted: "#566257", primary: "#4E6B53", onPrimary: "#FFFFFF", soft: "#E5ECE1", accent: "#A7BFA2" },
  sand: { bg: "#FAF6EF", fg: "#2A2419", muted: "#6B604D", primary: "#926B37", onPrimary: "#FFFFFF", soft: "#F0E6D5", accent: "#D6B98A" },
  clinic: { bg: "#F4F8FB", fg: "#0F2536", muted: "#4A6072", primary: "#1F6FA8", onPrimary: "#FFFFFF", soft: "#E3EEF6", accent: "#8CC0E3" },
  teal: { bg: "#F2F8F7", fg: "#0E2A28", muted: "#4B6461", primary: "#1E7A70", onPrimary: "#FFFFFF", soft: "#DDEEEB", accent: "#7FC4BA" },
  energy: { bg: "#111315", fg: "#F5F5F2", muted: "#B4B7B2", primary: "#D8F24A", onPrimary: "#111315", soft: "#1D2124", accent: "#D8F24A" },
  espresso: { bg: "#F7F1EA", fg: "#2A1C14", muted: "#6D5647", primary: "#5B3A26", onPrimary: "#F7F1EA", soft: "#EEE2D3", accent: "#C58B5C" },
  bistro: { bg: "#14171A", fg: "#F3EEE6", muted: "#B9B1A5", primary: "#BE513A", onPrimary: "#FFFFFF", soft: "#1F2327", accent: "#E0A458" },
  tomato: { bg: "#FFF8F1", fg: "#2A1510", muted: "#6E4E44", primary: "#C0392B", onPrimary: "#FFFFFF", soft: "#FBE7D6", accent: "#2E7D32" },
  volt: { bg: "#F5F6F8", fg: "#10151C", muted: "#4D5663", primary: "#F2B705", onPrimary: "#10151C", soft: "#E6E9EE", accent: "#10151C" },
  water: { bg: "#F3F7FC", fg: "#0C1F33", muted: "#48607A", primary: "#0B5CAD", onPrimary: "#FFFFFF", soft: "#E1ECF8", accent: "#5AA2E6" },
  timber: { bg: "#F7F3EC", fg: "#241C12", muted: "#65584A", primary: "#6B4F2A", onPrimary: "#FFFFFF", soft: "#ECE3D4", accent: "#B8894B" },
  paint: { bg: "#FBFAF7", fg: "#1D2433", muted: "#596276", primary: "#B75831", onPrimary: "#FFFFFF", soft: "#F1EEE7", accent: "#2F5D8A" },
  slate: { bg: "#F2F4F6", fg: "#161C24", muted: "#505B69", primary: "#2F3B4A", onPrimary: "#FFFFFF", soft: "#E1E6EB", accent: "#C0392B" },
  garden: { bg: "#F4F7EF", fg: "#1B2614", muted: "#56634B", primary: "#3F6B2A", onPrimary: "#FFFFFF", soft: "#E3EBD6", accent: "#9BBE5C" },
  brick: { bg: "#F8F4F1", fg: "#271915", muted: "#6A534B", primary: "#9C3D2C", onPrimary: "#FFFFFF", soft: "#EFE3DD", accent: "#C98A6D" },
  finance: { bg: "#F5F6F9", fg: "#0E1A2B", muted: "#4E5A6B", primary: "#0E2A4F", onPrimary: "#FFFFFF", soft: "#E4E8EF", accent: "#3A7BD5" },
  law: { bg: "#F7F5F0", fg: "#1C1A16", muted: "#5D584E", primary: "#2D2A24", onPrimary: "#F7F5F0", soft: "#ECE8DE", accent: "#9C7A3C" },
  mono: { bg: "#FFFFFF", fg: "#111111", muted: "#5A5A5A", primary: "#111111", onPrimary: "#FFFFFF", soft: "#F1F1F1", accent: "#111111" },
  fresh: { bg: "#F3FAF8", fg: "#0F2622", muted: "#4A6660", primary: "#12816D", onPrimary: "#FFFFFF", soft: "#DDF1EC", accent: "#7FD1BE" },
  garage: { bg: "#15181C", fg: "#F2F2F2", muted: "#A9AEB5", primary: "#C64C28", onPrimary: "#FFFFFF", soft: "#20252B", accent: "#E4572E" },
  road: { bg: "#F6F7F9", fg: "#121821", muted: "#525D6B", primary: "#2B59C3", onPrimary: "#FFFFFF", soft: "#E4E9F3", accent: "#F4B400" },
  flower: { bg: "#FDF7F8", fg: "#2A1A20", muted: "#6D5660", primary: "#A63D5E", onPrimary: "#FFFFFF", soft: "#F6E3E8", accent: "#6F9A5B" },
  // Kald og rolig, til massasje (yoga har sand, så de to magasinsidene ikke blir like).
  mist: { bg: "#F3F5F6", fg: "#1C2428", muted: "#56626A", primary: "#3F5F6B", onPrimary: "#FFFFFF", soft: "#E3E9EC", accent: "#9DB8C2" },
  // Oliven og messing, til catering (murer har tegl, så de to bento-sidene ikke blir like).
  olive: { bg: "#F6F5EE", fg: "#1E2116", muted: "#595F4E", primary: "#4A5A2A", onPrimary: "#FFFFFF", soft: "#E9E9DA", accent: "#C8A04A" },
  boutique: { bg: "#F6F3EF", fg: "#1E1B18", muted: "#625B53", primary: "#1E1B18", onPrimary: "#F6F3EF", soft: "#EBE5DD", accent: "#A8876A" },
} satisfies Record<string, DemoTheme>;

const hoursWeek = ["Man–fre 09–17", "Lør 10–15", "Søn stengt"];
const hoursShop = ["Man–fre 10–18", "Lør 10–16", "Søn stengt"];
const hoursCraft = ["Man–fre 07–15", "Akutt: etter avtale"];

export const demos: Demo[] = [
  // ---------------------------------------------------------------- Skjønnhet
  {
    slug: "frisor",
    group: "beauty",
    label: { no: "Frisør", en: "Hair salon", sv: "Frisör", da: "Frisør", fi: "Kampaamo" },
    name: "Salong Lykke",
    tagline: "Frisør i sentrum",
    title: "Klipp og farge hos frisører som tar seg tid.",
    text: "Dameklipp, herreklipp, farge og styling. Du bestiller time på nett på under ett minutt.",
    cta: "Book time",
    services: [
      { name: "Dameklipp", price: "fra 690 kr", desc: "Vask, klipp og føning, tilpasset håret ditt." },
      { name: "Herreklipp", price: "fra 490 kr", desc: "Klipp med saks eller maskin, med vask." },
      { name: "Farge og striper", price: "fra 1 290 kr", desc: "Helfarge, striper eller balayage, med pleie." },
      { name: "Oppsett og styling", price: "fra 850 kr", desc: "Til bryllup, ball og andre store dager." },
    ],
    about: "Vi er tre frisører som har klippet i sentrum i mange år. Si hva du ønsker deg, så sier vi hva som passer håret ditt.",
    hours: ["Tir–fre 09–18", "Lør 09–15", "Søn–man stengt"],
    template: "editorial",
    display: "bodoni",
    theme: t.blush,
  },
  {
    slug: "barber",
    group: "beauty",
    label: { no: "Barbershop", en: "Barbershop", sv: "Barberare", da: "Barber", fi: "Parturi" },
    name: "Nord Barbers",
    tagline: "Barbershop",
    title: "Herreklipp og skjegg, uten hastverk.",
    text: "Klassiske og moderne herreklipp, skjeggtrim og barbering med varm kniv.",
    cta: "Book stol",
    services: [
      { name: "Herreklipp", price: "450 kr", desc: "Klipp, vask og styling med voks eller pomade." },
      { name: "Skjeggtrim", price: "300 kr", desc: "Form, kontur og varmt håndkle." },
      { name: "Klipp og skjegg", price: "650 kr", desc: "Begge deler i samme time." },
      { name: "Barbering med varm kniv", price: "400 kr", desc: "Varme håndklær, skum og rakekniv." },
    ],
    about: "Drop-in når vi har ledig, ellers booker du stol på nett. Kaffen står klar.",
    hours: ["Man–fre 10–19", "Lør 10–16", "Søn stengt"],
    template: "cinematic",
    display: "bodoni",
    theme: t.charcoal,
  },
  {
    slug: "neglsalong",
    group: "beauty",
    label: { no: "Neglsalong", en: "Nail salon", sv: "Nagelsalong", da: "Neglesalon", fi: "Kynsistudio" },
    name: "Studio Pastell",
    tagline: "Negler og vipper",
    title: "Negler som holder i ukevis.",
    text: "Gelélakk, forlengelse, nail art og vippeløft. Alt utstyr steriliseres mellom hver kunde.",
    cta: "Book behandling",
    services: [
      { name: "Gelélakk hender", price: "590 kr", desc: "Neglebånd, form og gelélakk som sitter." },
      { name: "Forlengelse", price: "fra 890 kr", desc: "Gelé eller akryl, i lengden og formen du vil." },
      { name: "Nail art", price: "fra 100 kr", desc: "Mønstre, glitter og detaljer per negl." },
      { name: "Vippeløft", price: "650 kr", desc: "Løft og farge på dine egne vipper." },
    ],
    about: "Vi er en liten salong med mange faste kunder. Du får samme negltekniker hver gang hvis du vil.",
    hours: hoursShop,
    template: "magazine",
    display: "instrument",
    theme: t.lilac,
  },
  {
    slug: "hudpleie",
    group: "beauty",
    label: { no: "Hudpleie", en: "Skincare clinic", sv: "Hudvård", da: "Hudpleje", fi: "Ihonhoito" },
    name: "Hudklinikken Aura",
    tagline: "Hudpleie og ansiktsbehandlinger",
    title: "Behandlinger tilpasset huden din.",
    text: "Først en hudanalyse, så velger vi behandling: dyprens, kjemisk peeling eller microneedling.",
    cta: "Book hudanalyse",
    services: [
      { name: "Hudanalyse", price: "450 kr", desc: "Vi ser på huden og lager en plan med deg." },
      { name: "Dyprens ansikt", price: "990 kr", desc: "Rens, damp, uttrekk og maske." },
      { name: "Kjemisk peeling", price: "fra 1 190 kr", desc: "Jevnere hud, tilpasset hudtypen din." },
      { name: "Microneedling", price: "fra 1 890 kr", desc: "Stimulerer huden. Gir best resultat som kur." },
    ],
    about: "Vi er utdannede hudterapeuter. Vi ser på huden din før vi anbefaler noe, og sier fra hvis du ikke trenger behandling.",
    hours: hoursWeek,
    template: "editorial",
    display: "instrument",
    theme: t.sage,
  },
  {
    slug: "massasje",
    group: "beauty",
    label: { no: "Massasje", en: "Massage", sv: "Massage", da: "Massage", fi: "Hieronta" },
    name: "Ro Massasje",
    tagline: "Massasje og velvære",
    title: "En time for deg selv.",
    text: "Klassisk massasje, idrettsmassasje og hot stone i rolige behandlingsrom.",
    cta: "Book massasje",
    services: [
      { name: "Klassisk massasje 60 min", price: "890 kr", desc: "Løsner stiv nakke, skuldre og rygg." },
      { name: "Idrettsmassasje 60 min", price: "950 kr", desc: "Dypere trykk før eller etter trening." },
      { name: "Hot stone 75 min", price: "1 150 kr", desc: "Varme steiner og rolige strøk." },
      { name: "Gavekort", price: "valgfritt beløp", desc: "Sendes på e-post eller i fin konvolutt." },
    ],
    about: "Autoriserte massører. Si fra hvor det er stivt eller vondt, så tilpasser vi trykket.",
    hours: ["Man–fre 10–20", "Lør 10–16", "Søn stengt"],
    template: "magazine",
    display: "fraunces",
    theme: t.mist,
  },

  // ------------------------------------------------------------ Helse og trening
  {
    slug: "tannlege",
    group: "health",
    label: { no: "Tannlege", en: "Dentist", sv: "Tandläkare", da: "Tandlæge", fi: "Hammaslääkäri" },
    name: "Smil Tannklinikk",
    tagline: "Tannlege og tannpleie",
    title: "Tannlege for deg som gruer deg litt.",
    text: "Undersøkelse, rens, fyllinger og bleking. Vi tar imot nye pasienter.",
    cta: "Bestill time",
    services: [
      { name: "Undersøkelse og røntgen", price: "fra 890 kr", desc: "Full sjekk av tenner og tannkjøtt." },
      { name: "Tannrens", price: "fra 690 kr", desc: "Fjerner tannstein og misfarging." },
      { name: "Fylling", price: "fra 1 150 kr", desc: "Tannfarget fylling, med bedøvelse om du vil." },
      { name: "Tannbleking", price: "fra 3 500 kr", desc: "Hvitere tenner, med skinner til hjemmebruk." },
    ],
    about: "Vi forklarer hva vi gjør før vi gjør det, og stopper når du ber om det. Ingen har det travelt med deg i stolen.",
    hours: ["Man–fre 08–16", "Tor 08–19"],
    template: "bento",
    display: "grotesk",
    theme: t.clinic,
  },
  {
    slug: "fysioterapeut",
    group: "health",
    label: { no: "Fysioterapeut", en: "Physiotherapist", sv: "Fysioterapeut", da: "Fysioterapeut", fi: "Fysioterapeutti" },
    name: "Bevegelse Fysio",
    tagline: "Fysioterapi og rehabilitering",
    title: "Tilbake til det du liker å gjøre.",
    text: "Undersøkelse, behandling og treningsopplegg ved smerter og skader.",
    cta: "Bestill time",
    services: [
      { name: "Førstegangskonsultasjon", price: "750 kr", desc: "Undersøkelse, vurdering og en plan videre." },
      { name: "Oppfølgingstime", price: "590 kr", desc: "Behandling og øvelser, justert etter fremgangen." },
      { name: "Idrettsskade", price: "fra 590 kr", desc: "Fra skade til trening igjen, steg for steg." },
      { name: "Treningsveiledning", price: "650 kr", desc: "Et program du faktisk klarer å følge." },
    ],
    about: "Fysioterapeuter med erfaring fra idrett, rygg og nakke. Vi leter etter årsaken til plagene før vi behandler.",
    hours: ["Man–fre 07–19"],
    template: "editorial",
    display: "manrope",
    theme: t.teal,
  },
  {
    slug: "veterinaer",
    group: "health",
    label: { no: "Veterinær", en: "Vet", sv: "Veterinär", da: "Dyrlæge", fi: "Eläinlääkäri" },
    name: "Poter Dyreklinikk",
    tagline: "Veterinær for hund og katt",
    title: "Vi tar oss tid til dyret ditt.",
    text: "Vaksiner, helsesjekk, tannbehandling og akutt hjelp for hund, katt og smådyr.",
    cta: "Bestill time",
    services: [
      { name: "Helsesjekk og vaksine", price: "fra 790 kr", desc: "Grundig sjekk og vaksiner etter alder." },
      { name: "Konsultasjon", price: "fra 650 kr", desc: "Når dyret er sykt eller ikke helt seg selv." },
      { name: "Tannrens", price: "fra 2 400 kr", desc: "I narkose, med sjekk av hele munnen." },
      { name: "Kastrering", price: "fra 2 900 kr", desc: "Trygg operasjon og oppfølging etterpå." },
    ],
    about: "Dyret får bli kjent med rommet før undersøkelsen. Du får en forklaring du forstår, og et prisoverslag før vi behandler.",
    hours: ["Man–fre 08–18", "Lør 10–14"],
    template: "bento",
    display: "manrope",
    theme: t.sage,
  },
  {
    slug: "treningssenter",
    group: "health",
    label: { no: "Treningssenter / PT", en: "Gym / PT", sv: "Gym / PT", da: "Fitnesscenter / PT", fi: "Kuntosali / PT" },
    name: "Kraft Studio",
    tagline: "Trening og personlig trener",
    title: "Bli sterkere, uke for uke.",
    text: "Trening i små grupper, med personlig trener og et program laget for deg.",
    cta: "Prøv gratis time",
    services: [
      { name: "Medlemskap", price: "549 kr/mnd", desc: "Fri tilgang og en trener som setter deg i gang." },
      { name: "PT-time", price: "750 kr", desc: "Én til én, med program og oppfølging." },
      { name: "Småtrening (4 pers.)", price: "290 kr", desc: "PT i liten gruppe, til lavere pris." },
      { name: "Oppstartspakke", price: "1 490 kr", desc: "Tre PT-timer og et program laget for deg." },
    ],
    about: "Vi tar inn et begrenset antall medlemmer, så du slipper kø ved stativet.",
    hours: ["Alle dager 05–23"],
    template: "poster",
    display: "bricolage",
    theme: t.energy,
  },
  {
    slug: "yoga",
    group: "health",
    label: { no: "Yoga", en: "Yoga studio", sv: "Yoga", da: "Yoga", fi: "Jooga" },
    name: "Pust Yoga",
    tagline: "Yoga og meditasjon",
    title: "Rolige timer i et lyst studio.",
    text: "Vinyasa, yin og meditasjon, for nybegynnere og viderekomne.",
    cta: "Se timeplan",
    services: [
      { name: "Drop-in", price: "220 kr", desc: "Én time, uten binding." },
      { name: "Klippekort 10", price: "1 900 kr", desc: "Ti timer, brukes når det passer deg." },
      { name: "Månedskort", price: "790 kr", desc: "Alle timer i en måned." },
      { name: "Nybegynnerkurs", price: "1 200 kr", desc: "Grunnstillinger og pust, i rolig tempo." },
    ],
    about: "Du trenger ikke kunne noe fra før. Matte og utstyr låner du hos oss.",
    hours: ["Man–fre 07–21", "Lør–søn 09–13"],
    template: "magazine",
    display: "instrument",
    theme: t.sand,
  },

  // -------------------------------------------------------------- Mat og drikke
  {
    slug: "kafe",
    group: "food",
    label: { no: "Kafé", en: "Café", sv: "Kafé", da: "Café", fi: "Kahvila" },
    name: "Kaffebrenneriet Hav",
    tagline: "Kaffebar og bakst",
    title: "Kaffe vi brenner selv, og bakst rett fra ovnen.",
    text: "Nybrent kaffe, hjemmebakst og lunsj laget fra bunnen hver dag.",
    cta: "Se menyen",
    services: [
      { name: "Cappuccino", price: "52 kr", desc: "Bønner fra et lokalt brenneri." },
      { name: "Kanelbolle", price: "45 kr", desc: "Bakt her hver morgen." },
      { name: "Dagens suppe", price: "129 kr", desc: "Med surdeigsbrød og smør." },
      { name: "Surdeigsmacka", price: "119 kr", desc: "Skiftende fyll, alltid et vegetaralternativ." },
    ],
    about: "Vi brenner kaffen i bakrommet og baker alt selv. Sett deg ned, så tar vi bestillingen ved bordet.",
    hours: ["Man–fre 07–17", "Lør–søn 09–17"],
    template: "magazine",
    display: "fraunces",
    theme: t.espresso,
  },
  {
    slug: "restaurant",
    group: "food",
    label: { no: "Restaurant", en: "Restaurant", sv: "Restaurang", da: "Restaurant", fi: "Ravintola" },
    name: "Brygga Bistro",
    tagline: "Bistro ved sjøen",
    title: "Fisk og skalldyr fra brygga, på menyen samme dag.",
    text: "Menyen følger sesongen. Treretters, dagens fisk og vin som passer til.",
    cta: "Bestill bord",
    services: [
      { name: "Treretters meny", price: "695 kr", desc: "Sesongens beste, satt sammen av kjøkkensjefen." },
      { name: "Dagens fisk", price: "345 kr", desc: "Det som kom inn på brygga i dag." },
      { name: "Vinpakke", price: "450 kr", desc: "Et glass til hver rett." },
      { name: "Selskap og catering", price: "på forespørsel", desc: "Hele lokalet, eller maten levert til dere." },
    ],
    about: "Kjøkkenet er lite, og vi lager det meste fra bunnen hver dag. Bestill bord, særlig i helgene.",
    hours: ["Tir–lør 16–23", "Søn 14–21", "Man stengt"],
    template: "cinematic",
    display: "fraunces",
    theme: t.bistro,
  },
  {
    slug: "bakeri",
    group: "food",
    label: { no: "Bakeri", en: "Bakery", sv: "Bageri", da: "Bageri", fi: "Leipomo" },
    name: "Morgenbrød Bakeri",
    tagline: "Håndverksbakeri",
    title: "Brødet er varmt når du kommer.",
    text: "Vi står opp klokka fire. Surdeigsbrød, wienerbrød og kaker, bakt for hånd.",
    cta: "Bestill kake",
    services: [
      { name: "Surdeigsbrød", price: "69 kr", desc: "Langtidshevet og steinovnsbakt." },
      { name: "Skolebolle", price: "39 kr", desc: "Vaniljekrem og kokos, som den skal være." },
      { name: "Bløtkake (12 pers.)", price: "fra 590 kr", desc: "Bestill to dager før, med pynten du vil ha." },
      { name: "Frokostkurv", price: "fra 399 kr", desc: "Brød, bakst og pålegg, levert på døra." },
    ],
    about: "Vi baker alt i butikken og lar deigen heve lenge.",
    hours: ["Man–fre 07–17", "Lør 08–15", "Søn stengt"],
    template: "editorial",
    display: "fraunces",
    theme: t.sand,
  },
  {
    slug: "pizzeria",
    group: "food",
    label: { no: "Pizzeria", en: "Pizzeria", sv: "Pizzeria", da: "Pizzeria", fi: "Pizzeria" },
    name: "Forno Pizzeria",
    tagline: "Steinovnsbakt pizza",
    title: "Napolitansk pizza, rett fra steinovnen.",
    text: "Deigen hever i 48 timer. Pizzaen står 90 sekunder i ovnen.",
    cta: "Bestill takeaway",
    services: [
      { name: "Margherita", price: "179 kr", desc: "Tomat, fior di latte og basilikum." },
      { name: "Diavola", price: "199 kr", desc: "Sterk salami, chili og honning." },
      { name: "Tartufo", price: "229 kr", desc: "Trøffelkrem, sopp og parmesan." },
      { name: "Tiramisu", price: "89 kr", desc: "Laget i huset, med espresso." },
    ],
    about: "Et familiedrevet pizzeria. Vi tar ingen snarveier med deigen.",
    hours: ["Alle dager 14–22"],
    template: "poster",
    display: "bricolage",
    theme: t.tomato,
  },
  {
    slug: "catering",
    group: "food",
    label: { no: "Catering", en: "Catering", sv: "Catering", da: "Catering", fi: "Pitopalvelu" },
    name: "Fest og Fat Catering",
    tagline: "Catering for firma og selskap",
    title: "Vi lager maten, så du kan være vert.",
    text: "Lunsj til møter, tapas til fest og buffet til store selskap. Levert og ferdig anrettet.",
    cta: "Be om tilbud",
    services: [
      { name: "Møtelunsj", price: "fra 189 kr/pers.", desc: "Salater, baguetter og frukt, levert til kontoret." },
      { name: "Tapasbord", price: "fra 329 kr/pers.", desc: "Små retter til mingling og fest." },
      { name: "Festbuffet", price: "fra 449 kr/pers.", desc: "Varme og kalde retter, med dessert." },
      { name: "Servering", price: "på forespørsel", desc: "Folk som serverer og rydder etterpå." },
    ],
    about: "Vi lager maten, leverer den og rydder etterpå.",
    hours: hoursWeek,
    template: "bento",
    display: "fraunces",
    theme: t.olive,
  },

  // ----------------------------------------------------------------- Håndverk
  {
    slug: "elektriker",
    group: "trades",
    label: { no: "Elektriker", en: "Electrician", sv: "Elektriker", da: "Elektriker", fi: "Sähköasentaja" },
    name: "Lynrask Elektro",
    tagline: "Autorisert elektriker",
    title: "Elektriker som møter opp til avtalt tid.",
    text: "Installasjon, feilsøking, elbillader og smarthus, for privat og bedrift.",
    cta: "Få gratis befaring",
    services: [
      { name: "Elbillader montert", price: "fra 12 900 kr", desc: "Lader, kurs og montering til fast pris." },
      { name: "Nytt sikringsskap", price: "fra 18 500 kr", desc: "Moderne vern og jordfeilbrytere." },
      { name: "Feilsøking", price: "fra 990 kr", desc: "Vi finner feilen og sier hva den koster å fikse." },
      { name: "Smarthus", price: "på forespørsel", desc: "Lys, varme og styring fra mobilen." },
    ],
    about: "Autoriserte elektrikere. Du får pris før vi starter, og vi rydder etter oss.",
    hours: hoursCraft,
    template: "poster",
    display: "grotesk",
    theme: t.volt,
  },
  {
    slug: "rorlegger",
    group: "trades",
    label: { no: "Rørlegger", en: "Plumber", sv: "Rörmokare", da: "VVS-installatør", fi: "Putkiasentaja" },
    name: "Rørteknikk Vest",
    tagline: "Rørlegger",
    title: "Lekkasje? Vi er på vei.",
    text: "Bad, kjøkken, varmtvannsbereder og akutte lekkasjer. Fast pris på vanlige jobber.",
    cta: "Ring oss",
    services: [
      { name: "Ny varmtvannsbereder", price: "fra 14 900 kr", desc: "Vi tar ut den gamle og kobler til den nye." },
      { name: "Nytt toalett", price: "fra 6 900 kr", desc: "Vegghengt eller gulvstående, montert og tett." },
      { name: "Akutt lekkasje", price: "fra 1 490 kr", desc: "Vi kommer så fort vi kan og stopper vannet." },
      { name: "Totalrenovering bad", price: "på forespørsel", desc: "Rør, sluk og membran, med én kontaktperson." },
    ],
    about: "Godkjente rørleggere med våtromssertifikat. Du får prisen før vi starter.",
    hours: ["Man–fre 07–16", "Døgnvakt ved akutt lekkasje"],
    template: "bento",
    display: "manrope",
    theme: t.water,
  },
  {
    slug: "tomrer",
    group: "trades",
    label: { no: "Tømrer / snekker", en: "Carpenter / joiner", sv: "Snickare", da: "Tømrer / snedker", fi: "Kirvesmies / puuseppä" },
    name: "Laftet Bygg",
    tagline: "Tømrer og snekker",
    title: "Tilbygg, terrasse og kjøkken, bygget av egne fagfolk.",
    text: "Du har én snekker å forholde deg til, fra tegning til ferdig jobb.",
    cta: "Be om befaring",
    services: [
      { name: "Terrasse", price: "fra 1 900 kr/m²", desc: "Trykkimpregnert eller oljet tre, bygget for været." },
      { name: "Vindusbytte", price: "fra 9 900 kr", desc: "Nye vinduer, tettet og listet." },
      { name: "Kjøkkenmontering", price: "fra 14 900 kr", desc: "Vi monterer kjøkkenet du har kjøpt." },
      { name: "Tilbygg", price: "på forespørsel", desc: "Fra tegning og søknad til ferdig rom." },
    ],
    about: "Et lite snekkerfirma. Alle jobber gjøres av våre egne fagfolk, ikke av underleverandører.",
    hours: hoursCraft,
    template: "editorial",
    display: "fraunces",
    theme: t.timber,
  },
  {
    slug: "maler",
    group: "trades",
    label: { no: "Maler", en: "Painter", sv: "Målare", da: "Maler", fi: "Maalari" },
    name: "Fargerik Maling",
    tagline: "Malermester",
    title: "Ferdig malt, uten flekker.",
    text: "Innvendig og utvendig maling, tapetsering og sparkling.",
    cta: "Få pris",
    services: [
      { name: "Maling av rom", price: "fra 4 900 kr", desc: "Sparkling, tape og to strøk." },
      { name: "Utvendig husmaling", price: "på forespørsel", desc: "Vask, skraping og maling som tåler været." },
      { name: "Tapetsering", price: "fra 3 900 kr", desc: "Rette skjøter, også på gamle vegger." },
      { name: "Fargerådgivning", price: "gratis", desc: "Vi hjelper deg å velge farger som passer." },
    ],
    about: "Vi dekker til, maler og rydder etter oss.",
    hours: hoursCraft,
    template: "poster",
    display: "bricolage",
    theme: t.paint,
  },
  {
    slug: "taktekker",
    group: "trades",
    label: { no: "Taktekker", en: "Roofer", sv: "Takläggare", da: "Tagdækker", fi: "Kattoasentaja" },
    name: "Tett Tak",
    tagline: "Taktekking og takrenner",
    title: "Et tak du slipper å tenke på.",
    text: "Nytt tak, reparasjon, takrenner og inspeksjon. Garanti på arbeidet.",
    cta: "Få gratis befaring",
    services: [
      { name: "Takinspeksjon", price: "1 490 kr", desc: "Vi går over taket og gir deg en skriftlig rapport." },
      { name: "Reparasjon", price: "fra 3 900 kr", desc: "Lekkasjer, løse takstein og beslag." },
      { name: "Nye takrenner", price: "fra 9 500 kr", desc: "Renner og nedløp i stål eller aluminium." },
      { name: "Nytt tak", price: "på forespørsel", desc: "Takstein, shingel eller papp, fra riving til ferdig." },
    ],
    about: "Taktekkere med lang erfaring fra kystvær. Du får bilder av taket før og etter.",
    hours: hoursCraft,
    template: "cinematic",
    display: "bricolage",
    theme: t.slate,
  },
  {
    slug: "anleggsgartner",
    group: "trades",
    label: { no: "Anleggsgartner", en: "Landscape gardener", sv: "Trädgårdsanläggare", da: "Anlægsgartner", fi: "Viherrakentaja" },
    name: "Grønn Hage",
    tagline: "Anleggsgartner",
    title: "Vi bygger hagen fra grunnen av.",
    text: "Belegningsstein, plen, beplantning og støttemurer.",
    cta: "Be om befaring",
    services: [
      { name: "Belegningsstein", price: "fra 1 450 kr/m²", desc: "Grunnarbeid, kantstein og legging." },
      { name: "Ferdigplen", price: "fra 290 kr/m²", desc: "Grønn plen samme dag." },
      { name: "Hageplanlegging", price: "fra 2 900 kr", desc: "En tegning av hagen før vi begynner." },
      { name: "Hagestell", price: "fra 690 kr/t", desc: "Klipping, beskjæring og luking." },
    ],
    about: "Vi planlegger hagen sammen med deg før vi begynner å grave.",
    hours: ["Man–fre 07–16 (april–november)"],
    template: "cinematic",
    display: "fraunces",
    theme: t.garden,
  },
  {
    slug: "murer",
    group: "trades",
    label: { no: "Murer", en: "Bricklayer / tiler", sv: "Murare / plattsättare", da: "Murer / flisemontør", fi: "Muurari / laatoittaja" },
    name: "Mur og Flis",
    tagline: "Murer og flislegger",
    title: "Flislegging og mur med rette fuger.",
    text: "Bad, pipe, grunnmur og peis. Vi har våtromssertifikat.",
    cta: "Få pris",
    services: [
      { name: "Flislegging bad", price: "fra 890 kr/m²", desc: "Membran og fliser, etter våtromsnormen." },
      { name: "Pipehatt og pusse pipe", price: "fra 7 900 kr", desc: "Ny hatt og puss, så pipa tåler vinteren." },
      { name: "Grunnmursreparasjon", price: "på forespørsel", desc: "Sprekker og fukt, utbedret fra utsiden." },
      { name: "Peismontering", price: "fra 12 900 kr", desc: "Peis eller ovn, montert og meldt til brannvesenet." },
    ],
    about: "Vi måler opp nøye, og legger ikke en flis før underlaget er rett.",
    hours: hoursCraft,
    template: "bento",
    display: "bricolage",
    theme: t.brick,
  },

  // ---------------------------------------------------------------- Tjenester
  {
    slug: "regnskap",
    group: "services",
    label: { no: "Regnskapsfører", en: "Accountant", sv: "Redovisningsbyrå", da: "Bogholder", fi: "Tilitoimisto" },
    name: "Balanse Regnskap",
    tagline: "Autorisert regnskapsfører",
    title: "Vi tar regnskapet, så du kan drive bedriften.",
    text: "Bokføring, lønn, MVA og årsoppgjør for små og mellomstore bedrifter.",
    cta: "Book en prat",
    services: [
      { name: "Bokføring", price: "fra 1 490 kr/mnd", desc: "Vi fører løpende, du sender bilagene." },
      { name: "Lønn", price: "fra 290 kr/ansatt", desc: "Lønnskjøring, a-melding og feriepenger." },
      { name: "Årsoppgjør", price: "fra 7 900 kr", desc: "Regnskap, skattemelding og aksjonærregister." },
      { name: "Oppstartshjelp", price: "gratis første time", desc: "Selskapsform, MVA og det du må vite først." },
    ],
    about: "Autoriserte regnskapsførere. Du får svar på e-post samme dag, forklart uten faguttrykk.",
    hours: ["Man–fre 08–16"],
    template: "bento",
    display: "grotesk",
    theme: t.finance,
  },
  {
    slug: "advokat",
    group: "services",
    label: { no: "Advokat", en: "Lawyer", sv: "Advokat", da: "Advokat", fi: "Asianajaja" },
    name: "Holm og Dahl Advokater",
    tagline: "Advokatfirma",
    title: "Juridisk hjelp du forstår.",
    text: "Arbeidsrett, kontrakter, eiendom og familierett, for privatpersoner og bedrifter.",
    cta: "Bestill konsultasjon",
    services: [
      { name: "Første samtale", price: "30 min gratis", desc: "Vi hører på saken og sier hva vi kan gjøre." },
      { name: "Kontraktsgjennomgang", price: "fra 3 900 kr", desc: "Vi leser avtalen før du skriver under." },
      { name: "Arbeidsrett", price: "timepris", desc: "Oppsigelse, avskjed og arbeidsavtaler." },
      { name: "Arv og skifte", price: "timepris", desc: "Testament, skifte og tvister i familien." },
    ],
    about: "Du får vite hvor saken din står og hva den vil koste, før vi går videre.",
    hours: ["Man–fre 08–17"],
    template: "editorial",
    display: "bodoni",
    theme: t.law,
  },
  {
    slug: "fotograf",
    group: "services",
    label: { no: "Fotograf", en: "Photographer", sv: "Fotograf", da: "Fotograf", fi: "Valokuvaaja" },
    name: "Lys Fotostudio",
    tagline: "Fotograf",
    title: "Portretter, bryllup og bedriftsbilder.",
    text: "I studio eller der du er. Du får bildene innen to uker.",
    cta: "Book fotografering",
    services: [
      { name: "Portrett", price: "fra 2 490 kr", desc: "I studio eller ute, med ferdig redigerte bilder." },
      { name: "Bedriftsportretter", price: "fra 3 900 kr", desc: "Like bilder av hele teamet, på kontoret." },
      { name: "Bryllup", price: "fra 14 900 kr", desc: "Fra forberedelsene til første dans." },
      { name: "Produktbilder", price: "fra 490 kr/bilde", desc: "Hvit bakgrunn eller miljø, klare for nettbutikk." },
    ],
    about: "Én fotograf gjør hele jobben, fra planlegging til ferdige bilder.",
    hours: ["Etter avtale"],
    template: "cinematic",
    display: "instrument",
    theme: t.mono,
  },
  {
    slug: "renhold",
    group: "services",
    label: { no: "Renhold", en: "Cleaning", sv: "Städning", da: "Rengøring", fi: "Siivous" },
    name: "Skinn Renhold",
    tagline: "Renhold for hjem og bedrift",
    title: "Kom hjem til et rent hus.",
    text: "Fast vask, flyttevask, vindusvask og kontorrenhold.",
    cta: "Få pris",
    services: [
      { name: "Fast vask", price: "fra 590 kr/gang", desc: "Samme person hver gang, når det passer deg." },
      { name: "Flyttevask", price: "fra 3 490 kr", desc: "Grundig vask, klar til overtakelse." },
      { name: "Vindusvask", price: "fra 990 kr", desc: "Innvendig og utvendig, uten striper." },
      { name: "Kontorrenhold", price: "på forespørsel", desc: "Kveld eller morgen, så det er rent når dere kommer." },
    ],
    about: "Godkjent renholdsbedrift. Du får faste renholdere som kjenner hjemmet ditt.",
    hours: ["Man–lør 07–20"],
    template: "bento",
    display: "manrope",
    theme: t.fresh,
  },
  {
    slug: "bilverksted",
    group: "services",
    label: { no: "Bilverksted", en: "Garage", sv: "Bilverkstad", da: "Autoværksted", fi: "Autokorjaamo" },
    name: "Motorgarasjen",
    tagline: "Bilverksted og EU-kontroll",
    title: "Verksted for alle bilmerker, også elbil.",
    text: "Service, EU-kontroll, dekkskift og reparasjoner.",
    cta: "Bestill time",
    services: [
      { name: "EU-kontroll", price: "890 kr", desc: "Kontroll og utbedring på samme sted." },
      { name: "Service", price: "fra 2 490 kr", desc: "Etter bilprodusentens serviceplan." },
      { name: "Dekkskift", price: "590 kr", desc: "Skift, balansering og dekkhotell." },
      { name: "Elbilservice", price: "fra 1 990 kr", desc: "Bremser, filter og sjekk av batteriet." },
    ],
    about: "Mekanikerne forklarer hva som må gjøres nå, og hva som kan vente.",
    hours: ["Man–fre 07–16"],
    template: "poster",
    display: "bricolage",
    theme: t.garage,
  },
  {
    slug: "trafikkskole",
    group: "services",
    label: { no: "Trafikkskole", en: "Driving school", sv: "Trafikskola", da: "Køreskole", fi: "Autokoulu" },
    name: "Grønt Lys Trafikkskole",
    tagline: "Trafikkskole",
    title: "Førerkortet, uten stress.",
    text: "Trafikalt grunnkurs, kjøretimer og oppkjøring for klasse B og BE.",
    cta: "Meld deg på",
    services: [
      { name: "Trafikalt grunnkurs", price: "3 200 kr", desc: "Obligatorisk før du kan øvelseskjøre." },
      { name: "Kjøretime (45 min)", price: "790 kr", desc: "Henting hjemme, på skolen eller jobben." },
      { name: "Sikkerhetskurs bane", price: "4 900 kr", desc: "Glattkjøring og bremsing på øvingsbane." },
      { name: "Oppkjøringspakke", price: "2 900 kr", desc: "Leie av bil og en time før prøven." },
    ],
    about: "Tålmodige lærere og nye biler. Vi øver til du er trygg bak rattet.",
    hours: ["Man–fre 08–20", "Lør 09–15"],
    template: "poster",
    display: "grotesk",
    theme: t.road,
  },

  // ------------------------------------------------------------------- Butikk
  {
    slug: "blomsterbutikk",
    group: "retail",
    label: { no: "Blomsterbutikk", en: "Florist", sv: "Blomsterbutik", da: "Blomsterbutik", fi: "Kukkakauppa" },
    name: "Blomsterhagen",
    tagline: "Blomsterbutikk",
    title: "Buketter bundet for hånd, levert samme dag.",
    text: "Buketter, bryllup, begravelse og planter.",
    cta: "Bestill bukett",
    services: [
      { name: "Sesongbukett", price: "fra 395 kr", desc: "Bundet av det som er finest denne uka." },
      { name: "Brudebukett", price: "fra 1 490 kr", desc: "Vi planlegger den sammen med deg." },
      { name: "Sørgebinderi", price: "fra 890 kr", desc: "Krans, dekorasjon og bånd med tekst." },
      { name: "Levering", price: "fra 149 kr", desc: "Samme dag om du bestiller før kl. 12." },
    ],
    about: "Floristene binder buketten når du bestiller, med blomster som holder lenge.",
    hours: hoursShop,
    template: "magazine",
    display: "instrument",
    theme: t.flower,
  },
  {
    slug: "klesbutikk",
    group: "retail",
    label: { no: "Klesbutikk", en: "Clothing shop", sv: "Klädbutik", da: "Tøjbutik", fi: "Vaateliike" },
    name: "Atelier Nord",
    tagline: "Klær og tilbehør",
    title: "Klær du bruker i mange år.",
    text: "Få merker, naturlige materialer. Til hverdag og fest.",
    cta: "Se kolleksjonen",
    services: [
      { name: "Ullgensere", price: "fra 1 299 kr", desc: "Norsk ull, strikket for mange vintre." },
      { name: "Kåper og jakker", price: "fra 2 499 kr", desc: "Tidløse snitt i ull og bomull." },
      { name: "Skjorter", price: "fra 899 kr", desc: "Bomull og lin, i klassisk og løs passform." },
      { name: "Personlig styling", price: "gratis i butikk", desc: "Book en stund med oss i butikken." },
    ],
    about: "En liten butikk der vi har tid til å hjelpe deg med å finne riktig størrelse.",
    hours: hoursShop,
    template: "cinematic",
    display: "instrument",
    theme: t.boutique,
  },
];

/** Teksten som oversettes: alt en besøkende leser på eksempelsiden. */
export type DemoText = Pick<Demo, "name" | "tagline" | "title" | "text" | "cta" | "services" | "about" | "hours">;

/** Oversatt tekst per språk (norsk er grunnteksten i denne filen). */
const translations: Record<Exclude<Lang, "no">, Record<string, DemoText & { plural: string }>> = {
  en: demoEn,
  sv: demoSv,
  da: demoDa,
  fi: demoFi,
};

/** Eksemplet på valgt språk. Norsk er grunnteksten, de andre språkene hentes fra demos.<språk>.ts. */
export function localizeDemo(demo: Demo, lang: Lang): Demo {
  const text = lang === "no" ? undefined : translations[lang][demo.slug];
  if (!text) return demo;
  return { ...demo, name: text.name, tagline: text.tagline, title: text.title, text: text.text, cta: text.cta, services: text.services, about: text.about, hours: text.hours };
}

export function getDemo(slug: string, lang: Lang = "no") {
  const demo = demos.find((d) => d.slug === slug);
  return demo ? localizeDemo(demo, lang) : undefined;
}

/** Bransjen slik den står inne i en setning: «Nettside for frisør» / «Websites for hair salons» /
    «Kotisivut kampaamoille». */
export function industryPhrase(demo: Demo, lang: Lang) {
  // «Frisør» → «frisør», men «Treningssenter / PT» beholder «PT».
  if (lang === "no") return demo.label.no.charAt(0).toLowerCase() + demo.label.no.slice(1);
  return translations[lang][demo.slug]?.plural ?? demo.label[lang].toLowerCase();
}

/** Eksemplet ferdig oversatt og med bildene: det komponentene i src/components/demo trenger. */
export function demoView(demo: Demo, lang: Lang): DemoView {
  const local = localizeDemo(demo, lang);
  return {
    slug: demo.slug,
    group: demo.group,
    label: demo.label[lang],
    phrase: industryPhrase(demo, lang),
    name: local.name,
    tagline: local.tagline,
    title: local.title,
    text: local.text,
    cta: local.cta,
    services: local.services,
    about: local.about,
    hours: local.hours,
    template: demo.template,
    display: demo.display,
    ...(demo.focus ? { focus: demo.focus } : {}),
    ...(demo.backdrop ? { backdrop: demo.backdrop } : {}),
    theme: demo.theme,
    photos: demoPhotos[demo.slug] ?? {},
  };
}

/** Ett eksempel ferdig oversatt, eller undefined hvis bransjen ikke finnes. */
export function getDemoView(slug: string, lang: Lang) {
  const demo = demos.find((d) => d.slug === slug);
  return demo ? demoView(demo, lang) : undefined;
}

/** Alle eksemplene på ett språk, til byggeren og galleriet (sendes som props, ikke som kode). */
export function demoViews(lang: Lang) {
  return demos.map((d) => demoView(d, lang));
}
