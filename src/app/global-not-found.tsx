import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { fontVariables } from "@/lib/fonts";
import { brand } from "@/content/brand";
import { href, langInfo } from "@/lib/routes";
import { btnPrimary } from "@/lib/ui";
import "./globals.css";

// 404 for adresser som ikke finnes i det hele tatt (flere rot-layouter gjør at vi trenger denne).
// Siden vet ikke hvilket språk den besøkende kom fra, så den viser norsk og engelsk, og lenker til de andre språkene.
export const metadata: Metadata = {
  title: `Siden finnes ikke · Page not found | ${brand.name}`,
};

export default function GlobalNotFound() {
  return (
    <html lang="nb" className={`${fontVariables} h-full antialiased`}>
      <body className="h-full">
        <main className="flex min-h-full flex-col items-center justify-center px-5 py-24 text-center">
        <Logo variant="full" className="logo-draw h-auto w-72 max-w-full" />
        <h1 className="mt-10 font-display text-5xl sm:text-6xl">Siden finnes ikke</h1>
        <p className="mt-4 max-w-md text-lg text-ink-muted">Lenken kan være feil, eller siden er flyttet.</p>
        <p className="mt-6 max-w-md text-lg text-ink-muted" lang="en">
          <span className="font-medium text-navy">Page not found.</span> The link may be wrong, or the page has moved.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className={btnPrimary}>
            Til forsiden
          </Link>
          <Link href="/en" className="inline-flex min-h-12 items-center rounded-full border border-navy px-7 py-3.5 font-medium" lang="en">
            Go to the English site
          </Link>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 text-ink-muted">
          {(["sv", "da", "fi"] as const).map((l) => (
            <li key={l}>
              <Link href={href(l, "home")} lang={langInfo[l].html} hrefLang={langInfo[l].hreflang} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-navy">
                {langInfo[l].label}
              </Link>
            </li>
          ))}
        </ul>
        </main>
      </body>
    </html>
  );
}
