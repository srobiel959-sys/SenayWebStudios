"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { langInfo, switcherLangs, translatePath, type Lang } from "@/lib/routes";

// Språklenkene nederst på siden: samme side på hvert språk. Virker også uten JavaScript,
// fordi lenkene lages på serveren med adressen til siden som vises.

export function LanguageLinks({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="-my-3 flex flex-wrap items-center gap-x-4">
      {switcherLangs(lang).map((l) => (
        <Link
          key={l}
          href={translatePath(pathname, l)}
          hrefLang={langInfo[l].hreflang}
          lang={langInfo[l].html}
          aria-current={l === lang ? "true" : undefined}
          className={`inline-flex min-h-11 items-center hover:text-cream hover:underline hover:underline-offset-4 ${l === lang ? "text-cream" : ""}`}
        >
          {langInfo[l].label}
        </Link>
      ))}
    </nav>
  );
}
