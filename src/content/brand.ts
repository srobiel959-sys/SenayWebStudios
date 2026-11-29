// Merkevaren: én kilde for navn, domene og e-post. All kode henter herfra; ingenting hardkodes.
// Navnet er Frontdør. Det skal ikke byttes uten at eieren sier det eksplisitt (se CLAUDE.md).

export const brand = {
  name: "Frontdør",
  // TODO: bekreft etternavn og org.nr når ENK er registrert.
  legalName: "Frontdør Robiel",
  // TODO: organisasjonsnummer, f.eks. "123 456 789".
  orgNr: null as string | null,
  domain: "frontdor.no",
  url: "https://frontdor.no",
  email: "post@frontdor.no",
  tagline: "Nettsider for bedrifter",
  // TODO: engelsk tagline er en oversettelse, ikke bekreftet av eieren.
  taglineEn: "Websites for businesses",
  slogan: "Kundene dømmer deg ved døra.",
  location: "Askøy / Bergen",
  /** Stedene i `location`, hver for seg (til strukturerte data). */
  areas: ["Askøy", "Bergen"],
  colors: { navy: "#071630", cream: "#FAF8F5" },
};
