// Alle sider på alle språk. Norsk ligger på roten, de andre språkene under /en, /sv, /da og /fi.
//
// Nytt språk (f.eks. nordsamisk, "se"): legg det til i Lang, langs, langInfo og alle tabellene under,
// lag src/content/<språk>.ts og src/content/demos.<språk>.ts, og en rute-gruppe i src/app/ (se (sv)).

export type Lang = "no" | "en" | "sv" | "da" | "fi";

/** Alle språkene som bygges (ruting, translatePath). Rekkefølgen i språkvelgeren. */
export const langs: Lang[] = ["no", "en", "sv", "da", "fi"];

/** Lanseringsspråkene: de eneste i språkvelgeren, sidekartet og hreflang, og de eneste Google får indeksere.
    Svensk, dansk og finsk er bygget, men skjult (noindex, ingen lenker) til det finnes kunder der og en
    morsmålsleser har gått gjennom teksten. Legg et språk til her når det skal vises. */
export const publicLangs: Lang[] = ["no", "en"];

export function isPublicLang(lang: Lang) {
  return publicLangs.includes(lang);
}

/** Språkene i språkvelgeren på en side: lanseringsspråkene, og et skjult språk bare når man allerede står på det. */
export function switcherLangs(current: Lang): Lang[] {
  return isPublicLang(current) ? publicLangs : [...publicLangs, current];
}

type LangInfo = {
  /** <html lang>. */
  html: string;
  /** hreflang i sidekartet og <link rel="alternate">. */
  hreflang: string;
  /** Tall og datoer (Intl). */
  locale: string;
  /** Navnet på språket, skrevet på språket selv (språkvelgeren). */
  label: string;
  /** Forkortelsen på knappen. */
  short: string;
};

export const langInfo: Record<Lang, LangInfo> = {
  no: { html: "nb", hreflang: "nb-NO", locale: "nb-NO", label: "Norsk", short: "NO" },
  en: { html: "en", hreflang: "en", locale: "en-GB", label: "English", short: "EN" },
  sv: { html: "sv", hreflang: "sv", locale: "sv-SE", label: "Svenska", short: "SV" },
  da: { html: "da", hreflang: "da", locale: "da-DK", label: "Dansk", short: "DA" },
  fi: { html: "fi", hreflang: "fi", locale: "fi-FI", label: "Suomi", short: "FI" },
};

export type PageKey = "home" | "why" | "demos" | "services" | "process" | "pricing" | "about" | "contact" | "privacy";

const paths: Record<PageKey, Record<Lang, string>> = {
  home: { no: "/", en: "/en", sv: "/sv", da: "/da", fi: "/fi" },
  why: { no: "/hvorfor", en: "/en/why", sv: "/sv/varfor", da: "/da/hvorfor", fi: "/fi/miksi" },
  demos: { no: "/demoer", en: "/en/demos", sv: "/sv/exempel", da: "/da/eksempler", fi: "/fi/esimerkit" },
  services: { no: "/tjenester", en: "/en/services", sv: "/sv/tjanster", da: "/da/ydelser", fi: "/fi/palvelut" },
  process: { no: "/prosess", en: "/en/process", sv: "/sv/process", da: "/da/proces", fi: "/fi/prosessi" },
  pricing: { no: "/priser", en: "/en/pricing", sv: "/sv/priser", da: "/da/priser", fi: "/fi/hinnat" },
  about: { no: "/om", en: "/en/about", sv: "/sv/om-oss", da: "/da/om-os", fi: "/fi/meista" },
  contact: { no: "/kontakt", en: "/en/contact", sv: "/sv/kontakt", da: "/da/kontakt", fi: "/fi/yhteystiedot" },
  privacy: { no: "/personvern", en: "/en/privacy", sv: "/sv/integritet", da: "/da/privatliv", fi: "/fi/tietosuoja" },
};

/** Eksempelsidene (/demo/frisor) og bransjesidene (/nettside-for/frisor). Bransjen (slug) er lik på alle språk. */
const demoBase: Record<Lang, string> = { no: "/demo", en: "/en/demo", sv: "/sv/demo", da: "/da/demo", fi: "/fi/demo" };
const industryBase: Record<Lang, string> = {
  no: "/nettside-for",
  en: "/en/website-for",
  sv: "/sv/hemsida-for",
  da: "/da/hjemmeside-til",
  fi: "/fi/kotisivut",
};

export function href(lang: Lang, key: PageKey) {
  return paths[key][lang];
}

export function demoHref(lang: Lang, slug: string) {
  return `${demoBase[lang]}/${slug}`;
}

export function industryHref(lang: Lang, slug: string) {
  return `${industryBase[lang]}/${slug}`;
}

/** Alle hovedsidene, i rekkefølge (lenkene nederst på siden). */
export const navKeys: PageKey[] = ["why", "demos", "services", "process", "pricing", "about"];

/** Toppmenyen: fire valg (Hick). «Hvorfor nettside» og «Prosess» er seksjoner på forsiden,
 *  og sidene deres lenkes fortsatt nederst på siden. Mobilmenyen har i tillegg Kontakt. */
export const menuKeys: PageKey[] = ["demos", "services", "pricing", "about"];

/** Samme side på et annet språk (brukes av språkvelgeren). Ukjente adresser gir forsiden. */
export function translatePath(pathname: string, to: Lang): string {
  const clean = pathname.replace(/\/$/, "") || "/";
  for (const from of langs) {
    for (const [base, make] of [[demoBase[from], demoHref], [industryBase[from], industryHref]] as const) {
      const match = clean.startsWith(`${base}/`) ? clean.slice(base.length + 1) : null;
      if (match && !match.includes("/")) return make(to, match);
    }
  }
  for (const key of Object.keys(paths) as PageKey[]) {
    if (langs.some((from) => paths[key][from] === clean)) return paths[key][to];
  }
  return paths.home[to];
}

export function langFromPath(pathname: string): Lang {
  return langs.find((l) => l !== "no" && (pathname === paths.home[l] || pathname.startsWith(`${paths.home[l]}/`))) ?? "no";
}

/** Alle sider med språkversjoner, til sitemap og hreflang. */
export const allPageKeys = Object.keys(paths) as PageKey[];

/** hreflang → adresse for lanseringsspråkene, pluss x-default (norsk). Skjulte språk er ikke med. */
function languageMap(path: (lang: Lang) => string, prefix = "") {
  const out: Record<string, string> = {};
  for (const l of publicLangs) out[langInfo[l].hreflang] = `${prefix}${path(l)}`;
  out["x-default"] = `${prefix}${path("no")}`;
  return out;
}

export function alternates(key: PageKey, prefix = "") {
  return languageMap((l) => paths[key][l], prefix);
}

export function industryAlternates(slug: string, prefix = "") {
  return languageMap((l) => industryHref(l, slug), prefix);
}

/** Sidene innenfor ett språk (ikke norsk/engelsk, som har egne filer): lokal adresse → hva som skal vises.
    Brukes av fellesruten i src/app/(sv|da|fi). */
export type LocalPage = { kind: "page"; key: PageKey } | { kind: "demo"; slug: string } | { kind: "industry"; slug: string };

export function localPages(lang: Lang, slugs: string[]): { path: string[]; page: LocalPage }[] {
  const split = (p: string) => p.split("/").filter(Boolean).slice(1); // uten språkprefikset
  return [
    ...allPageKeys.map((key) => ({ path: split(paths[key][lang]), page: { kind: "page", key } as LocalPage })),
    ...slugs.map((slug) => ({ path: split(demoHref(lang, slug)), page: { kind: "demo", slug } as LocalPage })),
    ...slugs.map((slug) => ({ path: split(industryHref(lang, slug)), page: { kind: "industry", slug } as LocalPage })),
  ];
}
