import { DemoLink, Icon, btn, type DemoCtx } from "../kit";

// Slik jobber vi: fire steg på et blueprint-rutenett (håndverk og tjenester).

export function Process({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  const steps = d.group === "trades" ? c.process.trades : c.process.services;
  return (
    <section className="d-blueprint px-5 py-16 @3xl:px-12 @3xl:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 data-motion="rise" className="d-display d-t-h2 text-balance">
          {c.process.title}
        </h2>
        <DemoLink ctx={ctx} to="#kontakt" className={`${btn} bg-[var(--d-primary)] text-[var(--d-on)]`}>
          {d.cta}
          <Icon name="arrow" className="h-4 w-4" />
        </DemoLink>
      </div>
      <ol data-motion="stagger" className="mt-12 grid gap-3 @md:grid-cols-2 @3xl:grid-cols-4">
        {steps.map(([title, text], i) => (
          <li key={title} className="d-lift relative rounded-[1.5rem] border border-[var(--d-fg)]/10 bg-[var(--d-bg)] p-6 @3xl:p-7">
            <span className="d-display text-5xl leading-none text-[var(--d-ink)]">0{i + 1}</span>
            <h3 className="mt-10 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--d-muted)]">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
