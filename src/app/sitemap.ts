import type { MetadataRoute } from "next";
import { demos } from "@/content/demos";
import { site } from "@/content/shared";
import { allPageKeys, alternates, href, industryAlternates, industryHref, publicLangs } from "@/lib/routes";

// Bare lanseringsspråkene (norsk og engelsk). Svensk, dansk og finsk er skjult (se publicLangs i routes.ts).
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = allPageKeys.flatMap((key) =>
    publicLangs.map((lang) => ({
      url: `${site.url}${href(lang, key)}`,
      changeFrequency: "monthly" as const,
      priority: key === "home" ? 1 : 0.7,
      alternates: { languages: alternates(key, site.url) },
    })),
  );
  // Egne sider per bransje («nettside for frisør»).
  const industries = demos.flatMap((d) =>
    publicLangs.map((lang) => ({
      url: `${site.url}${industryHref(lang, d.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: industryAlternates(d.slug, site.url) },
    })),
  );
  return [...pages, ...industries];
}
