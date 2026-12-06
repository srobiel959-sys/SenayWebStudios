// Typene og bransjegruppene til eksempelsidene. Liten med vilje: klientkomponentene (byggeren og
// galleriet) importerer denne filen, men aldri demos.ts med alle tekstene på fem språk.

import type { Lang } from "@/lib/routes";

export type DemoGroup = "beauty" | "health" | "food" | "trades" | "services" | "retail";

export const demoGroups: ({ key: DemoGroup } & Record<Lang, string>)[] = [
  { key: "beauty", no: "Skjønnhet", en: "Beauty", sv: "Skönhet", da: "Skønhed", fi: "Kauneus" },
  { key: "health", no: "Helse og trening", en: "Health and fitness", sv: "Hälsa och träning", da: "Sundhed og træning", fi: "Terveys ja liikunta" },
  { key: "food", no: "Mat og drikke", en: "Food and drink", sv: "Mat och dryck", da: "Mad og drikke", fi: "Ruoka ja juoma" },
  { key: "trades", no: "Håndverk", en: "Trades", sv: "Hantverk", da: "Håndværk", fi: "Rakentaminen ja korjaus" },
  { key: "services", no: "Tjenester", en: "Services", sv: "Tjänster", da: "Service og rådgivning", fi: "Palvelut" },
  { key: "retail", no: "Butikk", en: "Retail", sv: "Butik", da: "Butik", fi: "Kaupat" },
];

export type DemoTheme = {
  bg: string; // sidebakgrunn
  fg: string; // tekst
  muted: string; // dempet tekst
  primary: string; // knapper og flater
  onPrimary: string; // tekst på primary
  soft: string; // kort og seksjoner
  accent: string; // detaljer
};

/** De fem malene (se docs/design-retning.md). Hver mal har sin egen toppseksjon og sitt eget uttrykk. */
export type Template = "editorial" | "cinematic" | "poster" | "bento" | "magazine";

/** Den levende bakgrunnen i toppen (src/components/demo/fx/). Bare på selve eksempelsiden og bare på PC;
    ellers står et stille lag i de samme fargene. */
export type Backdrop = "grainient" | "aurora" | "silk" | "lightRays" | "dotGrid";

/** Visningsskriften til overskriftene. Brødteksten er alltid Inter. */
export type Display = "bodoni" | "instrument" | "fraunces" | "grotesk" | "bricolage" | "manrope";

export type DemoService = {
  name: string;
  price: string;
  /** Én kort linje om tjenesten (maks ~60 tegn). Mangler den, vises ingenting. */
  desc?: string;
};

/** Bildene til et eksempel (public/demo/<slug>-hero|om|detalj.jpg). */
export type DemoPhotos = { hero?: string; om?: string; detalj?: string };

/** Ett eksempel, ferdig oversatt: alt komponentene trenger, og ingenting mer. */
export type DemoView = {
  slug: string;
  group: DemoGroup;
  /** Bransjen («Frisør», «Hair salon»). */
  label: string;
  /** Bransjen inne i en setning («frisør», «hair salons»). */
  phrase: string;
  name: string;
  tagline: string;
  title: string;
  text: string;
  cta: string;
  services: DemoService[];
  about: string;
  hours: string[];
  template: Template;
  display: Display;
  /** Fokuspunktet i toppbildet (CSS object-position), f.eks. "50% 30%". */
  focus?: string;
  /** Egen bakgrunn i toppen, eller "none". Standard kommer fra malen (backdropFor i fx/palette.ts). */
  backdrop?: Backdrop | "none";
  theme: DemoTheme;
  photos: DemoPhotos;
};
