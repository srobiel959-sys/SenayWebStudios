import { getContent } from "@/content";
import { brand, priceTable, site } from "@/content/shared";
import type { Lang } from "./routes";

// Landene vi leverer til, med engelske navn («Norway», «Sweden» …) fra ISO-kodene i brand.ts.
const countryName = new Intl.DisplayNames(["en"], { type: "region" });

export function businessSchema(lang: Lang) {
  const c = getContent(lang);
  const p = priceTable[lang];
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    email: site.email,
    logo: `${site.url}/brand/icon-512.png`,
    image: `${site.url}/og/frontdor-${lang}.png`,
    description: c.site.description,
    slogan: c.site.tagline,
    areaServed: brand.countries.map((code) => ({ "@type": "Country", name: countryName.of(code), identifier: code })),
    // TODO: organisasjonsnummer når ENK er registrert. Ingen adresse eller telefon før de er bestemt.
    ...(site.orgNr ? { taxID: site.orgNr } : {}),
    makesOffer: {
      "@type": "Offer",
      name: c.pricing.bundle.name,
      description: c.pricing.bundle.description,
      price: p.website,
      priceCurrency: p.currency,
      priceSpecification: [
        { "@type": "UnitPriceSpecification", price: p.website, priceCurrency: p.currency },
        { "@type": "UnitPriceSpecification", price: p.hosting, priceCurrency: p.currency, unitCode: "MON" },
      ],
    },
  };
}

export function pricingFaqSchema(lang: Lang) {
  const c = getContent(lang);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.pricing.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
