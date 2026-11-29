import type { MetadataRoute } from "next";
import { no } from "@/content/no";
import { brand, site } from "@/content/shared";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: no.site.description,
    lang: "nb",
    start_url: "/",
    display: "standalone",
    background_color: brand.colors.cream,
    theme_color: brand.colors.navy,
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
