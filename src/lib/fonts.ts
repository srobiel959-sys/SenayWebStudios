import { Bodoni_Moda, Inter, Manrope } from "next/font/google";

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

// Bodoni brukes bare av eksempelbedriftene med serif-overskrifter (DemoSite), så de ser ulike ut.
// Ikke forhåndslastet: nettleseren henter den bare på sidene som faktisk bruker den.
export const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  preload: false,
});

/** Klassene som gjør skriftene tilgjengelige som CSS-variabler på <html>. */
export const fontVariables = `${manrope.variable} ${inter.variable} ${bodoni.variable}`;
