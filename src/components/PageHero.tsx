import type { ReactNode } from "react";
import { Kicker } from "@/components/Kicker";
import { container } from "@/lib/ui";

// Felles topp for undersidene: en kort linje (kicker), overskriften (LCP), ingressen og eventuelle knapper.
// På PC står en tynn dørkarm til høyre og tegner seg ved første visning i økta (.door-draw i globals.css):
// døra fra logoen som idé, ikke logoen selv. Lyset i døråpningen er en svak gradient.
// tone "navy" gir mørkeblå bunn (brukes der siden under er hvit og trenger et tydelig skille).

export function PageHero({
  title,
  lead,
  kicker,
  tone = "light",
  children,
}: {
  title: string;
  lead?: string;
  kicker?: string;
  tone?: "light" | "navy";
  children?: ReactNode;
}) {
  const navy = tone === "navy";
  return (
    <section aria-labelledby="side-tittel" className={`relative overflow-hidden ${navy ? "bg-navy text-cream" : "border-b border-line"}`}>
      <div className={`${container} relative py-12 sm:py-28 lg:py-32`}>
        {/* Dørkarmen står på terskelen (bunnen av feltet), til høyre for teksten. Bare pynt. */}
        <div className="pointer-events-none absolute bottom-0 right-8 hidden h-[78%] w-52 lg:block" aria-hidden="true">
          <div className={`hero-in hero-in-4 absolute inset-0 bg-gradient-to-t ${navy ? "from-white/[0.08]" : "from-sand"} to-transparent`} />
          {/* Tre streker: venstre stolpe opp, overliggeren bortover, høyre stolpe ned. */}
          <div className={`door-draw absolute inset-0 ${navy ? "text-silver/50" : "text-silver"}`}>
            <span className="door-l absolute bottom-0 left-0 h-full w-px bg-current" />
            <span className="door-t absolute left-0 top-0 h-px w-full bg-current" />
            <span className="door-r absolute right-0 top-0 h-full w-px bg-current" />
          </div>
        </div>

        <div className="relative lg:pr-64">
          {kicker ? (
            <div className="hero-in mb-6 sm:mb-8">
              <Kicker light={navy}>{kicker}</Kicker>
            </div>
          ) : null}
          <h1
            id="side-tittel"
            className="hero-in max-w-4xl text-balance font-display text-[2.25rem] leading-[1.08] tracking-tight sm:text-6xl sm:leading-[1.05] lg:text-7xl"
          >
            {title}
          </h1>
          {lead ? (
            <p className={`hero-in hero-in-3 mt-5 max-w-2xl text-pretty text-base leading-relaxed sm:mt-8 sm:text-xl ${navy ? "text-cream-muted" : "text-ink-muted"}`}>
              {lead}
            </p>
          ) : null}
          {children ? <div className="hero-in hero-in-3 mt-8 sm:mt-10">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
