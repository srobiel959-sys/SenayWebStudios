import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { DemoPreview } from "@/components/demo/DemoPreview";
import { PreviewBar } from "@/components/demo/PreviewBar";
import { ScaledPreview } from "@/components/demo/ScaledPreview";
import { Faq } from "@/components/Faq";
import { ArrowCircle, ArrowIcon, CheckIcon } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { PricingCards } from "@/components/PricingCards";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/SectionHeading";
import { getContent } from "@/content";
import { demoCopy } from "@/content/demo-copy";
import { demos, getDemo, getDemoView, industryPhrase, type Demo } from "@/content/demos";
import { demoHref, href, industryHref, type Lang } from "@/lib/routes";
import { card, btnArrow, btnSecondary, container, kicker, press } from "@/lib/ui";

// Egen side per bransje («Nettside for frisør»), laget for å bli funnet på Google.
// All tekst er felles; bare bransjenavnet, eksemplet og listen over behov varierer.

/** Setter bransjen inn i teksten: «Nettside for frisør» / «Websites for hair salons». */
export function fillIndustry(text: string, demo: Demo, lang: Lang) {
  return text.replaceAll("{bransje}", industryPhrase(demo, lang));
}

export function IndustryView({ lang, slug }: { lang: Lang; slug: string }) {
  const demo = getDemo(slug, lang);
  const view = getDemoView(slug, lang);
  if (!demo || !view) notFound();
  const c = getContent(lang);
  const t = c.industry;
  const fill = (text: string) => fillIndustry(text, demo, lang);
  const others = demos.filter((d) => d.group === demo.group && d.slug !== demo.slug);

  return (
    <>
      <PageHero title={fill(t.title)} lead={t.lead} kicker={demo.label[lang]}>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Link href={href(lang, "contact")} className={btnArrow}>
            {t.primaryCta}
            <ArrowCircle />
          </Link>
          <a href="#eksempel" className={btnSecondary}>
            {t.exampleTitle}
          </a>
        </div>
      </PageHero>

      <section aria-labelledby="behov-tittel" className="py-14 sm:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <Reveal className="lg:col-span-5">
            <SectionHeading id="behov-tittel" title={t.needsTitle} lead={t.needsLead} />
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {t.needs[demo.group].map((need, i) => (
              <li key={need}>
                <Reveal delay={(i % 2) * 90} className={`h-full`}>
                  <div className={`${card} flex h-full gap-3 p-6`}>
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-navy" />
                    <span className="font-medium">{need}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="eksempel" aria-labelledby="eksempel-tittel" className="scroll-mt-24 border-t border-line bg-sand py-14 sm:py-28">
        <div className={container}>
          <Reveal>
            <h2 id="eksempel-tittel" className="font-display text-[2rem] tracking-tight sm:text-5xl">
              {t.exampleTitle}
            </h2>
          </Reveal>
          <div className="mt-10 rounded-[1.75rem] border border-line bg-sand/70 p-1.5 shadow-[0_40px_100px_-50px_rgba(7,24,49,0.4)]">
            <div className="overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-white">
              <PreviewBar badge={c.demos.badge} />
              <ScaledPreview id={demo.slug}>
                <DemoPreview d={view} copy={demoCopy(lang)} lang={lang} fictional={c.demos.fictional} />
              </ScaledPreview>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-muted">{t.exampleNote}</p>
            <Link href={demoHref(lang, demo.slug)} className="group -my-2 inline-flex min-h-11 shrink-0 items-center gap-2 font-medium">
              {t.openExample}
              <ArrowIcon className="h-4 w-4 transition-transform duration-200 ease-calm group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="pris-tittel" className="py-14 sm:py-28">
        <div className={container}>
          <h2 id="pris-tittel" className="font-display text-[2rem] tracking-tight sm:text-5xl">
            {t.pricingTitle}
          </h2>
          <Reveal className="mt-10">
            <PricingCards lang={lang} c={c} />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="sporsmal-tittel" className="border-t border-line py-14 sm:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <Reveal className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <SectionHeading id="sporsmal-tittel" title={c.pricing.faqTitle} />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-8">
            <Faq items={c.pricing.faq} />
          </Reveal>
        </div>
      </section>

      {others.length > 0 ? (
        <nav aria-labelledby="andre-tittel" className="border-t border-line py-14">
          <div className={container}>
            <h2 id="andre-tittel" className={kicker}>
              {t.otherTitle}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {others.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={industryHref(lang, d.slug)}
                    className={`inline-flex min-h-11 items-center rounded-full border border-line px-4 py-2 text-sm hover:border-navy/30 hover:bg-navy/5 ${press}`}
                  >
                    {fillIndustry(t.eyebrow, d, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      ) : null}

      <CtaBand lang={lang} c={c} />
    </>
  );
}
