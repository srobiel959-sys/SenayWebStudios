import Image from "next/image";
import { brand } from "@/content/brand";

// Frontdør-logoen. Filene ligger i /public/brand/ og lages av scripts/brand/make-logo.py
// (se brand-kit/README.md for regler). All tekst i SVG-ene er former, så logoen trenger ingen font.
// width/height under matcher filenes viewBox, så logoen aldri strekkes.
//
//   variant="horizontal"  ikon + ordmerke (menyen)          536.77 × 111.8
//   variant="stacked"     ikon over ordmerke + tagline      421.2 × 315.43 (norsk eller engelsk tagline)
//   variant="wordmark"    bare ordmerket                     413.2 × 95.3
//   variant="icon"        bare døra                          96 × 96
//
// plain = vanlig «ø» i stedet for døra i ordmerket. Bruk den i små størrelser (under ca. 32 px høyde).
// Filnavn: «-light» er til lys bakgrunn (mørkeblå logo), «-dark» til mørk bakgrunn (krem logo).

type Variant = "horizontal" | "stacked" | "wordmark" | "icon";

type LogoProps = {
  variant?: Variant;
  /** "dark" = mørkeblå logo (lys bakgrunn), "light" = krem logo (mørk bakgrunn). */
  tone?: "dark" | "light";
  /** Språket på taglinen i den stående logoen. */
  lang?: "no" | "en";
  /** Vanlig «ø» i ordmerket, til små størrelser. */
  plain?: boolean;
  className?: string;
  /** Sett tom alt når logoen står i en lenke som allerede har tilgjengelig tekst, eller er pynt. */
  alt?: string;
  /** Last inn tidlig (logoen øverst på siden). */
  preload?: boolean;
  loading?: "eager" | "lazy";
};

const sizes: Record<Variant, [number, number]> = {
  horizontal: [536.77, 111.8],
  stacked: [421.2, 315.43],
  wordmark: [413.2, 95.3],
  icon: [96, 96],
};

function file(variant: Variant, tone: "dark" | "light", lang: "no" | "en", plain: boolean) {
  const background = tone === "dark" ? "light" : "dark";
  switch (variant) {
    case "horizontal":
      return `frontdor-lockup-horizontal${plain ? "-plain" : ""}-${background}.svg`;
    case "stacked":
      return `frontdor-lockup-stacked${lang === "en" ? "-en" : ""}-${background}.svg`;
    case "wordmark":
      return `frontdor-wordmark${plain ? "-plain" : ""}-${background}.svg`;
    case "icon":
      return `frontdor-icon-${background}.svg`;
  }
}

export function Logo({
  variant = "horizontal",
  tone = "dark",
  lang = "no",
  plain = false,
  className = "h-8 w-auto",
  alt = brand.name,
  preload,
  loading,
}: LogoProps) {
  const [width, height] = sizes[variant];
  return (
    <Image
      src={`/brand/${file(variant, tone, lang, plain)}`}
      alt={alt}
      width={width}
      height={height}
      className={className}
      preload={preload}
      loading={loading}
    />
  );
}
