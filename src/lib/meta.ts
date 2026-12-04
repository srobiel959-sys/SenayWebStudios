import type { Metadata } from "next";
import { getContent } from "@/content";
import { brand, site } from "@/content/shared";
import { alternates, href, type Lang, type PageKey } from "./routes";

/** Delingsbildet (logoen i hvitt på navy, med slagordet) som vises når en lenke deles.
    Ligger fast i public/og/, ett per språk (lages av scripts/brand-assets.mjs). Hver side må ta det
    med selv: en side som setter egne openGraph-data, overskriver det den arver, også bilder fra
    Next-konvensjonen opengraph-image. */
export function shareImage(lang: Lang) {
  // Slagordet der det finnes, ellers taglinen (samme tekst som står på bildet).
  const alt = `${site.name} – ${brand.slogan[lang] ?? brand.tagline[lang]}`;
  return { url: `/og/frontdor-${lang}.png`, width: 1200, height: 630, alt };
}

// Metadata per side og språk: tittel, beskrivelse, kanonisk adresse og språkversjoner.
export function pageMeta(lang: Lang, key: PageKey): Metadata {
  const c = getContent(lang);
  const m = c.meta[key];
  const description = m.description || c.site.description;
  const path = href(lang, key);
  return {
    title: key === "home" ? { absolute: m.title } : m.title,
    description,
    alternates: { canonical: path, languages: alternates(key) },
    openGraph: {
      type: "website",
      locale: c.site.locale,
      url: path,
      siteName: site.name,
      images: [shareImage(lang)],
      title: key === "home" ? m.title : `${m.title} | ${site.name}`,
      description,
    },
    twitter: { card: "summary_large_image", images: [shareImage(lang).url] },
  };
}
