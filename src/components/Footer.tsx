import Link from "next/link";
import type { Content } from "@/content";
import { getDemo } from "@/content/demos";
import { sellerDetails, site } from "@/content/shared";
import { href, industryHref, navKeys, type Lang } from "@/lib/routes";
import { container } from "@/lib/ui";
import { LanguageLinks } from "./LanguageLinks";
import { Logo } from "./Logo";

/** Bransjene som lenkes fra footeren. */
const footerIndustries = ["frisor", "tannlege", "restaurant", "elektriker", "rorlegger", "tomrer"];

export function Footer({ lang, c }: { lang: Lang; c: Content }) {
  return (
    <footer className="bg-navy text-cream">
      <div className={`${container} grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-12 md:gap-12 md:py-16`}>
        <div className="col-span-2 flex flex-col items-start gap-4 border-b border-white/10 pb-10 md:col-span-12 md:pb-12">
          {/* Hele logoen, med taglinen på språket. Den hvite varianten, fordi footeren har mørk bakgrunn. */}
          <Logo variant="full" tone="light" lang={lang} loading="eager" className="h-auto w-72 max-w-full sm:w-80" />
        </div>

        <nav aria-label={c.ui.footerMenu} className="md:col-span-4">
          <h2 className="text-sm font-medium text-cream-muted">{c.ui.footerPages}</h2>
          <ul className="mt-3">
            {(["home", ...navKeys, "contact"] as const).map((key) => (
              <li key={key}>
                <Link href={href(lang, key)} className="inline-flex min-h-11 min-w-11 items-center hover:underline hover:underline-offset-4">
                  {c.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={c.industry.footerTitle} className="md:col-span-4">
          <h2 className="text-sm font-medium text-cream-muted">{c.industry.footerTitle}</h2>
          <ul className="mt-3">
            {footerIndustries.map((slug) => {
              const demo = getDemo(slug, lang);
              return demo ? (
                <li key={slug}>
                  <Link href={industryHref(lang, slug)} className="inline-flex min-h-11 min-w-11 items-center hover:underline hover:underline-offset-4">
                    {demo.label[lang]}
                  </Link>
                </li>
              ) : null;
            })}
            <li>
              <Link href={href(lang, "demos")} className="inline-flex min-h-11 min-w-11 items-center hover:underline hover:underline-offset-4">
                {c.industry.allIndustries} →
              </Link>
            </li>
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-4">
          <h2 className="text-sm font-medium text-cream-muted">{c.ui.footerContact}</h2>
          <p className="mt-4">
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-cream-muted">
              {site.email}
            </a>
          </p>
          <p className="mt-2">
            <Link href={href(lang, "contact")} className="inline-flex min-h-11 min-w-11 items-center hover:underline hover:underline-offset-4">
              {c.ui.sendInquiry}
            </Link>
          </p>
        </div>
      </div>

      <div
        className={`${container} flex flex-col gap-3 border-t border-cream-muted/20 py-6 text-sm text-cream-muted sm:flex-row sm:items-center sm:justify-between`}
      >
        <p>
          © {new Date().getFullYear()} {site.name}
          {sellerDetails(lang, c.ui.orgNr).map((part) => ` · ${part}`)}
        </p>
        <LanguageLinks lang={lang} label={c.ui.language} />
        <Link href={href(lang, "privacy")} className="-my-3 inline-flex min-h-11 min-w-11 items-center hover:text-cream hover:underline hover:underline-offset-4">
          {c.nav.privacy}
        </Link>
      </div>
    </footer>
  );
}
