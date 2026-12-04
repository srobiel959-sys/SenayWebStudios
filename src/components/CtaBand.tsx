import Link from "next/link";
import type { Content } from "@/content";
import { href, type Lang } from "@/lib/routes";
import { btnArrowLight, btnSecondaryLight, container } from "@/lib/ui";
import { ArrowCircle } from "./Icons";
import { Logo } from "./Logo";
import { PersonalText } from "./personal/PersonalText";
import { SketchProgress } from "./personal/SketchProgress";
import { Reveal } from "@/components/motion";

// Avsluttende oppfordring nederst på sidene: et mørkeblått kort med hvit tekst.
// signature (forsiden): logoen i hvitt og slagordet over overskriften, som en signatur.

export function CtaBand({ lang, c, signature }: { lang: Lang; c: Content; signature?: { slogan: string | null } }) {
  return (
    <section aria-labelledby="cta-tittel" className="py-10 sm:py-24">
      <div className={container}>
        <Reveal className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center text-cream sm:px-12 sm:py-28">
          <div className="relative">
            {signature ? (
              <div className="mb-10 flex flex-col items-center gap-4 sm:mb-14 sm:gap-5">
                <Logo variant="compact" tone="light" className="h-12 w-auto sm:h-16" />
                {signature.slogan ? (
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-cream-muted sm:text-sm">{signature.slogan}</p>
                ) : null}
              </div>
            ) : null}
            <h2 id="cta-tittel" className="mx-auto max-w-4xl text-balance font-display text-[2.25rem] leading-[1.08] tracking-tight sm:text-6xl sm:leading-[1.02] lg:text-7xl">
              <PersonalText template={c.personal.ctaTitle} fallback={c.cta.title} />
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-cream-muted sm:mt-7 sm:text-lg">{c.cta.lead}</p>
            <SketchProgress lead={c.personal.progressLead} steps={c.personal.progressSteps} />
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-11 sm:flex-row sm:items-center sm:gap-4">
              <Link href={href(lang, "contact")} className={btnArrowLight}>
                {c.cta.primary}
                <ArrowCircle tone="light" />
              </Link>
              <Link href={href(lang, "pricing")} className={btnSecondaryLight}>
                {c.cta.secondary}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
