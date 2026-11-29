// Felles for begge språk.

import { brand } from "./brand";

export { brand };

/** Navn, adresse og e-post, hentet fra merkevaren (brand.ts). */
export const site = {
  name: brand.name,
  // Kanonisk adresse: brukes til delingsbilder, sidekart og Google.
  // Merk: frontdor.no må være koblet til i Vercel før dette virker utad (se docs/rebrand-sjekkliste.md).
  url: brand.url,
  email: brand.email,
  orgNr: brand.orgNr,
};

/** Løftet om leveringstid: gratis utkast innen så mange virkedager. Brukes i all tekst. */
export const draftDays = 3;

/** Målte Lighthouse-tall for forsiden (mobil). Mål på nytt før tallene endres – vis aldri gjettede tall. */
export const lighthouse = {
  measured: "2026-11-15",
  scores: { performance: 90, accessibility: 100, bestPractices: 100, seo: 100 },
};

// Låste priser: kunden betaler akkurat det som står.
export const prices = {
  website: "4 599",
  hosting: "799",
};

/** Samme priser skrevet på engelsk: «4,599» i stedet for «4 599». */
export const pricesEn = {
  website: prices.website.replace(/\s/g, ","),
  hosting: prices.hosting.replace(/\s/g, ","),
};
