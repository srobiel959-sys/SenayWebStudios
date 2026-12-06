import type { Backdrop, DemoTheme, DemoView, Template } from "@/content/demo-groups";
import { contrast, themeVars } from "../kit";

// Fargene til de levende bakgrunnene (fx/), regnet ut på serveren fra temaet til eksemplet.
// Både det stille laget (CSS) og WebGL-effekten bruker dem, så overgangen mellom dem er rolig.
//
// Kontrastvakten (guard): hver farge som ligger bak tekst, sjekkes mot teksten og flyttes bort fra
// den til kontrasten er minst 5:1. Kravet er 4,5:1; resten er margin for kornet og lyset i
// effektene, som gjør enkeltpiksler litt lysere eller mørkere (målt med scripts/fx-check.mjs).

/** Standardbakgrunnen per mal. Et eksempel kan velge en annen med `backdrop` i content/demos.ts. */
export const backdropFor: Record<Template, Backdrop> = {
  poster: "grainient",
  editorial: "aurora",
  magazine: "silk",
  cinematic: "lightRays",
  bento: "dotGrid",
};

export function backdropOf(d: DemoView): Backdrop | "none" {
  return d.backdrop ?? backdropFor[d.template];
}

// ---------------------------------------------------------------------------- OKLab

type Lab = [number, number, number];

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c: number) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

function hexToLab(hex: string): Lab {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => toLinear(parseInt(h.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function labToLinear([L, a, b]: Lab) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** Tilbake til hex. Ligger fargen utenfor sRGB, tas metningen ned til den passer (lysheten holdes). */
function labToHex([L, a, b]: Lab) {
  let k = 1;
  let rgb = labToLinear([L, a, b]);
  for (let i = 0; i < 12 && rgb.some((c) => c < -1e-4 || c > 1 + 1e-4); i++) {
    k *= 0.85;
    rgb = labToLinear([L, a * k, b * k]);
  }
  return `#${rgb
    .map((c) => Math.round(Math.min(1, Math.max(0, toGamma(Math.min(1, Math.max(0, c))))) * 255).toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
}

/** Flytt en farge: lysheten med dL, kuløren med grader og metningen med en faktor. */
function shift(hex: string, dL: number, hue = 0, chroma = 1) {
  const [L, a, b] = hexToLab(hex);
  const c = Math.hypot(a, b) * chroma;
  const h = Math.atan2(b, a) + (hue * Math.PI) / 180;
  return labToHex([Math.min(0.99, Math.max(0.04, L + dL)), c * Math.cos(h), c * Math.sin(h)]);
}

const NEED = 5;

/** Kontrastvakten: flytt fargen bort fra teksten til kontrasten er minst 5:1. */
function guard(color: string, text: string) {
  const away = hexToLab(text)[0] > hexToLab(color)[0] ? -1 : 1;
  let out = color;
  for (let i = 0; i < 40 && contrast(out, text) < NEED; i++) out = shift(out, away * 0.012);
  return out;
}

// ---------------------------------------------------------------------------- Paletter

/** Fargene effekten får (data-fx-colors). Rekkefølgen betyr noe for hver effekt, se kommentarene. */
export function fxColors(kind: Backdrop, theme: DemoTheme): string[] {
  const v = themeVars(theme);
  const on = v["--d-on"];
  const p = theme.primary;

  switch (kind) {
    // Plakat: hele toppen i primærfargen, med en rolig, kornete flyt mellom en dypere tone og en
    // lys glød med litt annen kulør. [dyp, primær, glød, mellom].
    case "grainient":
      return [shift(p, -0.1, -6, 1.04), p, shift(p, 0.04, 14, 1.08), shift(p, -0.05, 4)].map((c) => guard(c, on));
    default:
      return [p, theme.accent, theme.soft];
  }
}

// ---------------------------------------------------------------------------- Det stille laget

// Korn som SVG (fractalNoise, gråtoner). Én liten flis som gjentas: billig å tegne, også på mobil.
const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.09'/%3E%3C/svg%3E\")";

/** Det stille laget: det man ser på mobil, med redusert bevegelse, uten WebGL og før effekten er klar. */
export function stillBackground(kind: Backdrop, colors: string[]): string {
  switch (kind) {
    case "grainient": {
      const [deep, base, glow, mid] = colors;
      return [
        grain,
        `radial-gradient(70% 90% at 85% 10%, ${glow}, transparent 70%)`,
        `radial-gradient(60% 80% at 10% 95%, ${deep}, transparent 75%)`,
        `linear-gradient(160deg, ${base} 30%, ${mid})`,
      ].join(", ");
    }
    default:
      return "none";
  }
}
