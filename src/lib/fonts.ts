import { Inter, Manrope } from "next/font/google";

// Frontdors skrifter (merkevaremanualen): Manrope til overskrifter (samme familie som ordmerket),
// Inter til brødtekst. Begge er variable fonter, så alle vektene ligger i én fil hver.

export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/** Klassene som gjør skriftene tilgjengelige som CSS-variabler på <html>. */
export const fontVariables = `${manrope.variable} ${inter.variable}`;

// Eksempelsidenes visningsskrifter (Bodoni, Instrument Serif, Fraunces …) ligger i src/components/demo/fonts.ts.
