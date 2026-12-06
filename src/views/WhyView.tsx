import { CompareCards } from "@/components/CompareCards";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/SectionHeading";
import { WhyReasons } from "@/components/WhyReasons";
import { getContent } from "@/content";
import { href, type Lang } from "@/lib/routes";
import { container } from "@/lib/ui";

export function WhyView({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const { why, comparison } = c;
  return (
    <>
      <PageHero title={why.title} lead={why.lead} kicker={c.nav.why} />

      <section aria-labelledby="grunner-tittel" className="py-14 sm:py-28">
        <div className={container}>
          <h2 id="grunner-tittel" className="sr-only">
            {why.reasonsHeading}
          </h2>
          <WhyReasons items={why.items} />
        </div>
      </section>

      <section aria-labelledby="forskjell-tittel" className="border-y border-line bg-sand py-14 sm:py-28">
        <div className={container}>
          <Reveal>
            <SectionHeading id="forskjell-tittel" title={comparison.title} />
          </Reveal>
          <div className="mt-14">
            <CompareCards
              left={comparison.without}
              right={comparison.with}
              cta={comparison.cta}
              ctaHref={href(lang, "contact")}
              downside={c.ui.downside}
              upside={c.ui.upside}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="sporsmal-tittel" className="py-14 sm:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <Reveal className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <SectionHeading id="sporsmal-tittel" title={c.ui.whatYouWonder} />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-8">
            <Faq items={c.faqGeneral} />
          </Reveal>
        </div>
      </section>

      <CtaBand lang={lang} c={c} />
    </>
  );
}
