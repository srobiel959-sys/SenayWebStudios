import { Bodoni_Moda, Bricolage_Grotesque, Fraunces, Instrument_Serif, Space_Grotesk } from "next/font/google";
import type { Display } from "@/content/demo-groups";

// Visningsskriftene til eksempelsidene (se docs/design-retning.md). Ingen av dem er forhåndslastet,
// og bare latin: nettleseren henter en fil først når et eksempel faktisk bruker skriften, så Frontdor-
// sidene betaler ingenting. Brødteksten i eksemplene er Inter, som resten av siden.

const bodoni = Bodoni_Moda({ variable: "--font-bodoni", subsets: ["latin"], axes: ["opsz"], style: ["normal", "italic"], display: "swap", preload: false });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", preload: false });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["SOFT", "opsz"], style: ["normal", "italic"], display: "swap", preload: false });
const grotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap", preload: false });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz", "wdth"], display: "swap", preload: false });

/** Klassene som gjør skriftene tilgjengelige som CSS-variabler. Settes på roten av hvert eksempel. */
export const demoFontVariables = [bodoni, instrument, fraunces, grotesk, bricolage].map((f) => f.variable).join(" ");

/** Klassen som velger visningsskriften (.dd-* i demo.css). Manrope er Frontdors egen og ligger alltid på siden. */
export const displayClass: Record<Display, string> = {
  bodoni: "dd-bodoni",
  instrument: "dd-instrument",
  fraunces: "dd-fraunces",
  grotesk: "dd-grotesk",
  bricolage: "dd-bricolage",
  manrope: "dd-manrope",
};
