import type { Content } from "@/content";
import { lighthouse } from "@/content/shared";
import { container } from "@/lib/ui";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "../SectionHeading";

// Fire målte Lighthouse-tall som ringer, i samme stil som Google viser dem, men i navy (merkevaren).

type Key = keyof typeof lighthouse.scores;
const order: Key[] = ["performance", "accessibility", "bestPractices", "seo"];

function Ring({ value }: { value: number }) {
  const r = 34;
  const length = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-24 sm:w-24" aria-hidden="true">
      <circle cx="40" cy="40" r={r} fill="none" stroke="currentColor" strokeWidth="6" className="text-navy/12" />
      <circle
        cx="40"
        cy="40"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${(value / 100) * length} ${length}`}
        transform="rotate(-90 40 40)"
        className="text-navy"
      />
      <text x="40" y="47" textAnchor="middle" className="fill-navy font-sans text-[22px] font-medium">
        {value}
      </text>
    </svg>
  );
}

export function LighthouseScores({ proof }: { proof: Content["proof"] }) {
  return (
    <section aria-labelledby="malt-tittel" className="border-t border-line py-14 sm:py-28">
      <div className={`${container} grid items-center gap-8 sm:gap-14 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-5">
          <SectionHeading id="malt-tittel" title={proof.title} lead={proof.lead} />
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7">
          <ul className="grid grid-cols-4 gap-2 sm:gap-4">
            {order.map((key) => (
              <li key={key} className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-white px-1 py-3 text-center sm:gap-3 sm:rounded-[1.5rem] sm:p-5">
                <Ring value={lighthouse.scores[key]} />
                <span className="hyphens-auto text-[0.7rem] font-medium leading-tight [overflow-wrap:anywhere] sm:text-sm">
                  <span className="sr-only">
                    {lighthouse.scores[key]} {proof.outOf} –{" "}
                  </span>
                  {proof.labels[key]}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-muted">{proof.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
