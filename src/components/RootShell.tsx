import type { Metadata, Viewport } from "next";
import { getContent, site } from "@/content";
import { fontVariables } from "@/lib/fonts";
import { shareImage } from "@/lib/meta";
import { isPublicLang, langInfo, type Lang } from "@/lib/routes";
import { ChatWidget } from "./ChatWidget";
import { Footer } from "./Footer";
import { Header } from "./Header";
import "../app/globals.css";

// Felles rot-layout for alle språkene. Hvert språk har sin egen rot-layout
// (app/(no), app/(en), app/(sv) …), så <html lang> alltid er riktig.

const isProduction = process.env.VERCEL_ENV === "production";

export function rootMetadata(lang: Lang): Metadata {
  const c = getContent(lang);
  const title = c.meta.home.title;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    description: c.site.description,
    applicationName: site.name,
    openGraph: { type: "website", locale: c.site.locale, siteName: site.name, title, description: c.site.description, images: [shareImage(lang)] },
    twitter: { card: "summary_large_image", images: [shareImage(lang).url] },
    // Bare produksjonen skal i Google, og bare lanseringsspråkene (norsk og engelsk).
    // Forhåndsvisninger, lokale bygg og de skjulte språkene (sv, da, fi) får noindex.
    robots: isProduction && isPublicLang(lang) ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const rootViewport: Viewport = { themeColor: "#ffffff" };

// Toppen av siden tones inn når siden lastes (se html[data-intro] i globals.css). Merket settes når
// inntoningen er ferdig (700 ms etter DOMContentLoaded), så sidene man går til etterpå i appen står
// ferdig med en gang. Ingenting lagres i nettleseren: en ny lasting spiller inntoningen (400 ms) igjen.
// Fast tekst uten data fra besøkende; CSP-en tillater inline-skript.
const introScript =
  'document.addEventListener("DOMContentLoaded",function(){setTimeout(function(){' +
  'document.documentElement.dataset.intro="done"},700)});';

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const c = getContent(lang);
  return (
    // suppressHydrationWarning: skriptet over setter data-intro på <html> utenom React.
    <html lang={langInfo[lang].html} className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router: <head> i rot-layouten er riktig her */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#innhold"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-cream"
        >
          {c.ui.skipToContent}
        </a>
        <Header lang={lang} nav={c.nav} ui={c.ui} />
        <main id="innhold" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} c={c} />
        <ChatWidget lang={lang} labels={c.chat} nav={c.nav} />
      </body>
    </html>
  );
}
