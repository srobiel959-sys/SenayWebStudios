import type { MetadataRoute } from "next";
import { site } from "@/content/shared";

// Bare produksjonen skal i Google. Forhåndsvisninger (og lokale bygg) stenger alt.
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
