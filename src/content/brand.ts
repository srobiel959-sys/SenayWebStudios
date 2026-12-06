// Merkevaren: én kilde for navn, domene og e-post. All kode henter herfra; ingenting hardkodes.
// Navnet er Frontdor, uten ø (eieren bestemte det 01.12.2026). Det skal ikke byttes uten at eieren
// sier det eksplisitt (se CLAUDE.md).

import type { Lang } from "@/lib/routes";

export const brand = {
  name: "Frontdor",
  // TODO: bekreft etternavn og org.nr når ENK er registrert.
  legalName: "Frontdor Robiel",
  // TODO: organisasjonsnummer, f.eks. "123 456 789".
  orgNr: null as string | null,
  domain: "frontdor.no",
  url: "https://frontdor.no",
  // Den offentlige bedriftsadressen (eieren valgte den 04.12.2026).
  // TODO: bytt til "post@frontdor.no" når e-post på domenet er satt opp og virker.
  email: "post.frontdor@gmail.com",
  /** Portrettet av Senay på Om oss (en fil i public/, f.eks. "/om/senay.jpg", helst 1200×1500).
      TODO: null til Senay har sendt et bilde. Da viser siden et mørkeblått felt med logosymbolet. */
  portrait: null as string | null,
  /** Taglinen per språk. Bare den norske er bekreftet av eieren; de andre er oversettelser (TODO: bekreft). */
  tagline: {
    no: "Nettsider for bedrifter",
    en: "Websites for businesses",
    sv: "Hemsidor för företag",
    da: "Hjemmesider til virksomheder",
    fi: "Kotisivut yrityksille",
  } satisfies Record<Lang, string>,
  /** Slagordet per språk. null = ikke bestemt, og vises ikke.
      TODO: forslag som eieren må godkjenne før de tas i bruk:
        en «Customers judge you at the door.»
        sv «Kunderna dömer dig vid dörren.»
        da «Kunderne dømmer dig ved døren.»
        fi «Asiakkaat arvioivat sinut jo ovella.» */
  slogan: {
    no: "Kundene dømmer deg ved døra.",
    en: null,
    sv: null,
    da: null,
    fi: null,
  } satisfies Record<Lang, string | null> as Record<Lang, string | null>,
  /** Området vi leverer i: hele Norge (eieren bestemte det 04.12.2026, etter en kort runde med bare Askøy, Sotra og Bergen).
      Skriv aldri «hele Norden» på de offentlige sidene. Svensk, dansk og finsk er skjult (se publicLangs i routes.ts)
      og beholder sin egen tekst til de skal vises. */
  location: "Hele Norge",
  /** Området i løpende tekst («nettsider for bedrifter i hele Norge»). */
  area: { no: "i hele Norge", en: "across Norway" },
  /** Området i strukturerte data (JSON-LD areaServed). */
  areasServed: [{ "@type": "Country", name: "Norway", identifier: "NO" }],
  /** Frontdors farger: Deep Navy (hovedfarge), Pure White (bakgrunn og kontrast) og Silver Grey (aksent). */
  colors: { navy: "#071831", white: "#FFFFFF", silver: "#A6A9B0" },
};
