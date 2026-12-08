import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { DemoGallery } from "@/components/demo/DemoGallery";
import { PageHero } from "@/components/PageHero";
import { getContent } from "@/content";
import { demoCopy } from "@/content/demo-copy";
import { demoGroups, demos, demoViews, localizeDemo } from "@/content/demos";
import { industryHref, type Lang } from "@/lib/routes";
import { card, container, kicker } from "@/lib/ui";

export function DemosView({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  return (
    <>
      <PageHero title={c.demos.title} lead={c.demos.lead} kicker={c.nav.demos} tone="navy" />

      <section aria-label={c.demos.choose} className="py-14 sm:py-28">
        <div className={container}>
          <DemoGallery lang={lang} items={demoViews(lang)} copy={demoCopy(lang)} labels={c.demos} />
        </div>
      </section>

      {/* Alle eksempler som lenker, gruppert */}
      <section aria-labelledby="alle-tittel" className="border-t border-line bg-sand py-14 sm:py-28">
        <div className={container}>
          <h2 id="alle-tittel" className="font-display text-4xl">
            {c.demos.allExamples} <span className="whitespace-nowrap font-sans text-lg text-ink-muted">· {demos.length} {c.demos.count}</span>
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {demoGroups.map((g) => (
              <div key={g.key} className={`${card} h-full px-6 pb-3 pt-6`}>
                <div>
                  <h3 className={kicker}>{g[lang]}</h3>
                  <ul className="mt-3 divide-y divide-line">
                    {demos
                      .filter((d) => d.group === g.key)
                      .map((d) => (
                        <li key={d.slug}>
                          <Link
                            href={industryHref(lang, d.slug)}
                            className="group flex items-center justify-between gap-4 py-3 transition-colors hover:text-navy"
                          >
                            <span>
                              <span className="font-medium">{d.label[lang]}</span>
                              <span className="block text-sm text-ink-muted">{localizeDemo(d, lang).name}</span>
                            </span>
                            <span
                              aria-hidden="true"
                              className="text-ink-muted transition-[translate,color] duration-200 ease-calm group-hover:translate-x-1 group-hover:text-navy motion-reduce:group-hover:translate-x-0"
                            >
                              →
                            </span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} c={c} />
    </>
  );
}
