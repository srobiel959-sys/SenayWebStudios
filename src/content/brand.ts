// Merkevaren: én kilde for navn, domene og e-post. All kode henter herfra; ingenting hardkodes.
// Navnet er Frontdor, uten ø (eieren bestemte det 01.12.2026). Det skal ikke byttes uten at eieren
// sier det eksplisitt (se CLAUDE.md).

import type { Lang } from "@/lib/routes";

export const brand = {
  name: "Frontdor",
  // Selgeropplysningene (bunnen og kontaktsiden) viser bare det som er fylt ut. Juridisk navn vises
  // først når orgNr er satt, så et navn som ikke er registrert aldri står som det juridiske.
  // TODO: bekreft etternavn og org.nr når ENK er registrert.
  legalName: "Frontdor Robiel",
  // TODO: organisasjonsnummer, f.eks. "123 456 789".
  orgNr: null as string | null,
  /** Forretningsadressen, f.eks. "Gate 1, 5300 Kleppestø". TODO: null til Senay har bestemt den. */
  address: null as string | null,
  /** Merverdiavgift. Senay bestemte 08.12.2026: «Frontdor er ikke mva-registrert», og det står ved alle
      priser (money i shared.ts). Plikten til å registrere seg kommer når omsetningen passerer 50 000 kr
      i løpet av 12 måneder (merverdiavgiftsloven § 2-1). Da settes denne til true, og teksten ved
      prisene må bestemmes på nytt (TODO). */
  vatRegistered: false as boolean,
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
