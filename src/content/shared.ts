// Felles for alle språk.

import { langInfo, type Lang } from "@/lib/routes";
import { brand } from "./brand";

export { brand };

/** Navn, adresse og e-post, hentet fra merkevaren (brand.ts). */
/** Produksjonsdomenet Vercel oppgir for prosjektet: frontdor.no når domenet er koblet til i Vercel,
    til da senaywebstudios.vercel.app. Offentlig informasjon (et domenenavn), ingen hemmelighet.
    Lokalt finnes den ikke, og da brukes brand.url. */
const productionHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: brand.name,
  // Kanonisk adresse: brukes til delingsbilder, sidekart og Google. Følger domenet i Vercel, så delingsbildene
  // virker på vercel.app før frontdor.no er koblet, og bytter selv når domenet er på plass.
  url: productionHost ? `https://${productionHost}` : brand.url,
  email: brand.email,
  orgNr: brand.orgNr,
};

/** Løftet om leveringstid: gratis utkast innen så mange virkedager. Brukes i all tekst. */
export const draftDays = 3;

/** Målte Lighthouse-tall for forsiden (mobil). Mål på nytt før tallene endres – vis aldri gjettede tall. */
export const lighthouse = {
  // Lighthouse 13.5, mobil, median av tre kjøringer mot et produksjonsbygg (VERCEL_ENV=production).
  measured: "2026-12-02",
  scores: { performance: 92, accessibility: 100, bestPractices: 100, seo: 100 },
};

// ---------------------------------------------------------------------------- Priser

export type Currency = "NOK" | "SEK" | "DKK" | "EUR";

/** Låste priser per språk, i hele kroner/euro. Kunden betaler akkurat det som står.
    TODO: beløpene i svenske kroner (sv), danske kroner (da) og euro (fi) kommer fra eieren. Til de er
    bestemt, viser disse språkene den norske prisen, tydelig merket «NOK» (aldri bare «kr»).
    Bytt bare currency og beløp her: all tekst, nedtellingen på forsiden og JSON-LD følger med. */
export const priceTable: Record<Lang, { currency: Currency; website: number; hosting: number }> = {
  no: { currency: "NOK", website: 4599, hosting: 799 },
  en: { currency: "NOK", website: 4599, hosting: 799 },
  sv: { currency: "NOK", website: 4599, hosting: 799 },
  da: { currency: "NOK", website: 4599, hosting: 799 },
  fi: { currency: "NOK", website: 4599, hosting: 799 },
};

/** Valutaen slik den skrives på språket. Andre valutaer skrives med koden («NOK»). */
const localUnit: Record<Lang, Partial<Record<Currency, string>>> = {
  no: { NOK: "kr" },
  en: {},
  sv: { SEK: "kr" },
  da: { DKK: "kr." },
  fi: { EUR: "€" },
};

/** «per måned» i kortform: «799 kr/mnd», «NOK 799/mo». */
const perMonthUnit: Record<Lang, string> = { no: "mnd", en: "mo", sv: "mån", da: "md.", fi: "kk" };

const NBSP = " ";

/** Tallet slik det skrives på språket: «4 599», «4,599», «4.599». Mellomrom er hardt, så tallet aldri deles. */
export function formatAmount(lang: Lang, n: number) {
  return new Intl.NumberFormat(langInfo[lang].locale).format(n).replace(/\s/g, NBSP);
}

/** Ferdige pristekster for ett språk, til innholdsfilene og prisboksene. */
export function money(lang: Lang) {
  const { currency, website, hosting } = priceTable[lang];
  const unit = localUnit[lang][currency] ?? currency;
  // Engelsk: «NOK 4,599». Alle de andre: «4 599 kr» / «4 599 NOK».
  const before = lang === "en";
  const prefix = before ? `${unit}${NBSP}` : "";
  const suffix = before ? "" : `${NBSP}${unit}`;
  const fmt = (n: number) => `${prefix}${formatAmount(lang, n)}${suffix}`;
  return {
    currency,
    unit,
    prefix,
    suffix,
    /** «/mnd» */
    perMonthSuffix: `/${perMonthUnit[lang]}`,
    websiteAmount: website,
    hostingAmount: hosting,
    /** «4 599» uten valuta (prisboksene setter valutaen selv). */
    websiteNumber: formatAmount(lang, website),
    hostingNumber: formatAmount(lang, hosting),
    zero: fmt(0),
    website: fmt(website),
    hosting: fmt(hosting),
    /** «799 kr/mnd» */
    perMonth: `${fmt(hosting)}/${perMonthUnit[lang]}`,
    /** Månedsprisen per dag, rundet opp: «27 kr». */
    perDay: fmt(Math.ceil(hosting / 30)),
  };
}

export type Money = ReturnType<typeof money>;

/** En dato («2026-11-15») skrevet ut på språket: «15. november 2026», «15 November 2026», «15.11.2026» … */
export function formatDate(lang: Lang, iso: string, style: "long" | "numeric" = "long") {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(langInfo[lang].locale, {
    day: "numeric",
    month: style === "long" ? "long" : "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
