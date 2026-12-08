import Link from "next/link";
import { Fragment } from "react";
import { CtaBand } from "@/components/CtaBand";
import { CountUp } from "@/components/home/CountUp";
import { DemoShowcase } from "@/components/home/DemoShowcase";
import { GoogleStory } from "@/components/home/GoogleStory";
import { LiveBuilder } from "@/components/home/LiveBuilder";
import { LighthouseScores } from "@/components/home/LighthouseScores";
import { ProcessLine } from "@/components/home/ProcessLine";
import { WordReveal } from "@/components/home/WordReveal";
import { ArrowCircle, ArrowIcon, CheckIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Reveal, Stagger } from "@/components/motion";
import { PersonalText } from "@/components/personal/PersonalText";
import { RandomDemoLink } from "@/components/personal/RandomDemoLink";
import { demoCopy } from "@/content/demo-copy";
import { demos, demoViews } from "@/content/demos";
import { SectionHeading } from "@/components/SectionHeading";
import { WhyReasons } from "@/components/WhyReasons";
import { getContent } from "@/content";
import { demoHref, href, type Lang } from "@/lib/routes";
import { businessSchema } from "@/lib/schema";
import { btnArrowLight, container } from "@/lib/ui";

/** Ordene i overskriften reiser seg ett og ett (se .word-rise i globals.css). */
function RisingWords({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ");
  // Mellomrommet står utenfor masken, ellers forsvinner det i inline-block.
  return words.map((word, i) => (
    <Fragment key={i}>
      <span className="word-mask">
        <span className="word-rise" style={{ animationDelay: `${(start + i) * 60}ms` }}>
          {word}
        </span>
      </span>
      {i < words.length - 1 ? " " : null}
    </Fragment>
  ));
}

export function HomeView({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const { hero, numbers } = c;

  return (
    <>
      <JsonLd data={businessSchema(lang)} />

      {/* 1. Hero: pitchen, og så bygger kundens egen nettside seg opp mens hen skriver */}
      <section aria-labelledby="hero-tittel" className="relative -mt-[4.25rem] sm:-mt-20">
        <div className={`${container} relative flex flex-col items-center pb-14 pt-28 text-center sm:pb-24 sm:pt-40`}>
          {/* Tones ned mens byggeren jobber, så blikket går til rammen (se LiveBuilder). */}
          <div className="hero-dim flex flex-col items-center">
            <h1
              id="hero-tittel"
              className="max-w-6xl text-balance font-display text-[2.5rem] leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.9rem]"
            >
              <RisingWords text={hero.title} />
            </h1>
            {/* Spørsmålet som skapte nysgjerrigheten står igjen, men som en mindre linje: H1 er hva vi gjør. */}
            <p className="hero-in hero-in-2 mt-4 text-balance font-display text-2xl leading-tight tracking-tight text-ink-muted sm:mt-6 sm:text-4xl lg:text-5xl">
              {hero.question}
            </p>
            <p className="hero-in hero-in-3 mt-5 max-w-xl text-balance text-base leading-relaxed text-ink-muted sm:mt-8 sm:text-xl">{hero.lead}</p>
          </div>
          <div className="hero-in hero-in-4 mt-7 w-full sm:mt-10">
            <LiveBuilder
              lang={lang}
              items={demoViews(lang)}
              copy={demoCopy(lang)}
              labels={c.builder}
              fictionalLabel={c.demos.fictional}
              exampleBadge={c.demos.badge}
              contactPath={href(lang, "contact")}
            />
            {/* Risikoen tas bort med en gang: det viktigste står i de to første skjermene, der det meste av oppmerksomheten er. */}
            <p className="mt-4 text-sm text-ink-muted">{hero.reassurance}</p>
          </div>
        </div>
      </section>

      {/* 2. Google-historien: spilles av mens man scroller */}
      <GoogleStory story={c.story} id="historien-tittel" />

      {/* 3. Hvorfor nettside: utsagnet (ordene lyser opp) og de fire grunnene */}
      <section id="hvorfor" aria-labelledby="hvorfor-tittel" className="scroll-mt-24 py-16 sm:py-32">
        <div className={container}>
          <h2 id="hvorfor-tittel" className="sr-only">
            {c.why.eyebrow}
          </h2>
          <WordReveal
            text={c.statement}
            className="mx-auto max-w-5xl text-balance text-center font-display text-[1.75rem] leading-[1.2] tracking-tight sm:text-6xl lg:text-7xl"
          />
          <div className="mt-12 sm:mt-20">
            <WhyReasons items={c.why.items} />
          </div>
        </div>
      </section>

      {/* 4. Eksempler: ekte skjermbilder av eksempelsidene på mørk bunn (det første «wow» etter byggeren) */}
      <section id="eksempler" aria-labelledby="eksempler-tittel" className="scroll-mt-24 overflow-x-clip bg-navy py-16 text-cream sm:py-32">
        <div className={`${container} flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16`}>
          <Reveal>
            <SectionHeading id="eksempler-tittel" title={c.demos.homeTitle} lead={c.demos.homeLead} tone="dark" size="xl" />
          </Reveal>
          <Reveal delay={100} className="flex shrink-0 flex-col items-start gap-2 lg:items-end lg:pb-2">
            <Link href={href(lang, "demos")} className={btnArrowLight}>
              {c.demos.allExamples}
              <ArrowCircle tone="light" />
            </Link>
            {/* Et lite overraskelsesmoment: hvilken bransje kommer? */}
            <RandomDemoLink
              hrefs={demos.map((d) => demoHref(lang, d.slug))}
              className="inline-flex min-h-11 items-center gap-2 text-cream-muted underline decoration-white/30 underline-offset-8 transition-colors duration-150 hover:text-cream hover:decoration-white"
            >
              {c.demos.random}
            </RandomDemoLink>
          </Reveal>
        </div>
        {/* Litt bredere enn resten av siden, så skjermbildene får plass. */}
        <div className="mx-auto mt-12 w-full max-w-[96rem] px-5 sm:mt-20 sm:px-8">
          <DemoShowcase lang={lang} badge={c.demos.badge} />
        </div>
      </section>

      {/* 5. Målte tall: bevis i stedet for skryt (hvit mellom de to mørke seksjonene) */}
      <LighthouseScores proof={c.proof} />

      {/* 6. Prisen: «0 kr» som blikkfang på mørk bunn, resten teller opp */}
      <section aria-labelledby="pris-tittel" className="relative overflow-hidden bg-navy py-14 text-cream sm:py-28">
        <div className={`${container} relative grid items-center gap-10 sm:gap-14 lg:grid-cols-12`}>
          <Reveal className="lg:col-span-7">
            <h2 id="pris-tittel" className="font-display text-3xl tracking-tight sm:text-4xl">
              <PersonalText template={c.personal.priceTitle} fallback={numbers.title} />
            </h2>
            <p className="mt-4 whitespace-nowrap font-display text-[4.5rem] leading-[0.9] tracking-tight sm:mt-6 sm:text-[11rem] sm:leading-[0.85] lg:text-[13rem]">
              <CountUp value={numbers.items[0].value} prefix={numbers.items[0].prefix} suffix={numbers.items[0].suffix} lang={lang} />
            </p>
            <p className="mt-4 text-xl text-cream-muted">{numbers.items[0].label}</p>
          </Reveal>

          <Stagger className="space-y-4 lg:col-span-5" step={120}>
            {numbers.items.slice(1).map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/15 bg-white/[0.06] p-7 sm:p-8">
                <p className="whitespace-nowrap font-display text-[2.5rem] tracking-tight sm:text-6xl">
                  <CountUp value={item.value} prefix={item.prefix} suffix={item.suffix} lang={lang} />
                </p>
                <p className="mt-2 text-cream-muted">{item.label}</p>
              </div>
            ))}
            <div>
              <p className="flex items-center gap-2.5 pt-2 text-cream-muted">
                <CheckIcon className="h-4 w-4 shrink-0 text-silver" />
                {numbers.note}
              </p>
              <Link
                href={href(lang, "pricing")}
                className="group mt-4 inline-flex min-h-11 items-center gap-2 font-medium underline decoration-white/30 underline-offset-8 transition-colors duration-150 hover:decoration-white"
              >
                {numbers.link}
                <ArrowIcon className="h-4 w-4 transition-transform duration-200 ease-calm group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
              </Link>
            </div>
          </Stagger>
        </div>
      </section>

      {/* 7. Prosessen langs en linje som fylles opp */}
      <section id="prosess" aria-labelledby="prosess-tittel" className="scroll-mt-24 border-t border-line py-14 sm:py-28">
        <div className={`${container} grid gap-10 sm:gap-16 lg:grid-cols-12`}>
          <Reveal className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <SectionHeading id="prosess-tittel" title={c.process.title} lead={c.process.lead} />
          </Reveal>
          <div className="lg:col-span-7">
            <ProcessLine steps={c.process.steps} />
          </div>
        </div>
      </section>

      {/* 8. Avslutning: logoen og slagordet (der det finnes) over oppfordringen, så navnet sitter igjen */}
      <CtaBand lang={lang} c={c} signature={{ slogan: c.slogan }} />
    </>
  );
}
