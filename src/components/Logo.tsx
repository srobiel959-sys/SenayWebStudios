import Image from "next/image";
import { brand } from "@/content/brand";
import type { Lang } from "@/lib/routes";
import { logoSizes } from "./logo-sizes.generated";

// FRONTDOR-logoen: den geometriske døra og ordmerket i Manrope. Filene ligger i /public/brand/ og
// lages av scripts/brand/make-identity.py (regler i brand-kit/README.md). All tekst i SVG-ene er
// former, så logoen trenger ingen font. Målene kommer fra logo-sizes.generated.ts (samme skript),
// så logoen aldri strekkes.
//
//   variant="compact"  symbol + FRONTDOR, uten tagline (menyen og små flater)
//   variant="full"     symbol + FRONTDOR + taglinen på språket (lang): bunnen, Om oss, 404
//   variant="symbol"   bare døra
//
// Filnavn: «-navy» er til lys bakgrunn, «-hvit» til mørk bakgrunn.

type Variant = "compact" | "full" | "symbol";

type LogoProps = {
  variant?: Variant;
  /** "dark" = navy logo (lys bakgrunn), "light" = hvit logo (mørk bakgrunn). */
  tone?: "dark" | "light";
  /** Språket på taglinen i den fulle logoen. */
  lang?: Lang;
  className?: string;
  /** Sett tom alt når logoen står i en lenke som allerede har tilgjengelig tekst, eller er pynt. */
  alt?: string;
  /** Last inn tidlig (logoen øverst på siden). */
  preload?: boolean;
  loading?: "eager" | "lazy";
};

function file(variant: Variant, tone: "dark" | "light", lang: Lang) {
  const color = tone === "dark" ? "navy" : "hvit";
  switch (variant) {
    case "compact":
      return `frontdor-kompakt-${color}.svg`;
    case "full":
      return `frontdor-logo-${color}-${lang}.svg`;
    case "symbol":
      return `frontdor-symbol-${color}.svg`;
  }
}

export function Logo({
  variant = "compact",
  tone = "dark",
  lang = "no",
  className = "h-8 w-auto",
  alt = brand.name,
  preload,
  loading,
}: LogoProps) {
  const [width, height] = variant === "full" ? logoSizes.full[lang] : logoSizes[variant];
  return (
    <Image
      src={`/brand/${file(variant, tone, lang)}`}
      alt={alt}
      width={width}
      height={height}
      className={className}
      preload={preload}
      loading={loading}
    />
  );
}
