import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { demos, getDemo } from "@/content/demos";
import { pageMeta } from "@/lib/meta";
import { demoHref, industryAlternates, industryHref, isPublicLang, localPages, type Lang, type LocalPage, type PageKey } from "@/lib/routes";
import { AboutView } from "./AboutView";
import { ContactView } from "./ContactView";
import { DemoPageView } from "./DemoPageView";
import { DemosView } from "./DemosView";
import { fillIndustry, IndustryView } from "./IndustryView";
import { PricingView } from "./PricingView";
import { PrivacyView } from "./PrivacyView";
import { ProcessView } from "./ProcessView";
import { ServicesView } from "./ServicesView";
import { WhyView } from "./WhyView";

// Alle undersidene for et språk som ikke har egne filer per side (svensk, dansk, finsk og senere samisk).
// src/app/(sv)/sv/[...path]/page.tsx er bare tre linjer som kaller localRoute("sv").
// Forsiden ligger i en egen fil (src/app/(sv)/sv/page.tsx). Adressene står i src/lib/routes.ts.

type Params = { params: Promise<{ path: string[] }> };

const views: Record<Exclude<PageKey, "home">, (props: { lang: Lang }) => React.ReactNode> = {
  why: WhyView,
  demos: DemosView,
  services: ServicesView,
  process: ProcessView,
  pricing: PricingView,
  about: AboutView,
  contact: ContactView,
  privacy: PrivacyView,
};

/** «Eksempel: Frisør» i fanen på eksempelsidene. */
const exampleWord: Partial<Record<Lang, string>> = { sv: "Exempel", da: "Eksempel", fi: "Esimerkki" };

export function localRoute(lang: Lang) {
  const pages = localPages(lang, demos.map((d) => d.slug)).filter((p) => p.path.length > 0);
  const find = (path: string[]): LocalPage | undefined => pages.find((p) => p.path.join("/") === path.join("/"))?.page;

  function generateStaticParams() {
    return pages.map((p) => ({ path: p.path }));
  }

  // Skjulte språk (ikke i publicLangs) skal ikke i Google: noindex på hver underside,
  // fordi sidenes egne metadata ellers overstyrer rot-layouten.
  const hidden: Metadata = isPublicLang(lang) ? {} : { robots: { index: false, follow: false } };

  async function generateMetadata({ params }: Params): Promise<Metadata> {
    return { ...(await metadataFor(params)), ...hidden };
  }

  async function metadataFor(params: Params["params"]): Promise<Metadata> {
    const page = find((await params).path);
    const c = getContent(lang);
    if (!page) return { title: c.notFound.title };
    if (page.kind === "page") return pageMeta(lang, page.key);
    const demo = getDemo(page.slug, lang);
    if (!demo) return { title: c.notFound.title };
    if (page.kind === "demo") {
      return {
        title: `${exampleWord[lang] ?? c.nav.demos}: ${demo.label[lang]}`,
        alternates: { canonical: demoHref(lang, page.slug) },
        // Oppdiktede bedrifter skal ikke dukke opp i Google.
        robots: { index: false, follow: true },
      };
    }
    return {
      title: fillIndustry(c.industry.title, demo, lang),
      description: fillIndustry(c.industry.metaDescription, demo, lang),
      alternates: { canonical: industryHref(lang, page.slug), languages: industryAlternates(page.slug) },
    };
  }

  async function Page({ params }: Params) {
    const page = find((await params).path);
    if (!page) notFound();
    if (page.kind === "demo") return <DemoPageView lang={lang} slug={page.slug} />;
    if (page.kind === "industry") return <IndustryView lang={lang} slug={page.slug} />;
    if (page.key === "home") notFound();
    const View = views[page.key];
    return <View lang={lang} />;
  }

  return { generateStaticParams, generateMetadata, Page };
}
