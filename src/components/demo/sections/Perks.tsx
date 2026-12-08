import { Icon, type DemoCtx } from "../kit";

// Stripen rett under toppen: fire korte fordeler (Gratis befaring, Fast pris …), tegnet i malens stil.
// Den står også i forhåndsvisningene, så første skjerm ser ferdig ut.

export function Perks({ ctx }: { ctx: DemoCtx }) {
  const perks = ctx.c.perks[ctx.d.group];

  switch (ctx.d.template) {
    case "cinematic":
      return (
        <ul data-motion="stagger" className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 bg-[var(--d-dark)] px-5 py-6 text-sm text-[var(--d-light)] @3xl:gap-x-12 @3xl:py-7">
          {perks.map(([icon, label]) => (
            <li key={label} className="flex items-center gap-3">
              <Icon name={icon} draw className="h-5 w-5 opacity-80" />
              <span className="uppercase tracking-[0.16em]">{label}</span>
            </li>
          ))}
        </ul>
      );
    case "poster":
      return (
        <ul data-motion="stagger" className="grid grid-cols-2 bg-[var(--d-dark)] text-[var(--d-light)] @3xl:grid-cols-4">
          {perks.map(([icon, label], i) => (
            <li
              key={label}
              className={`flex items-center gap-3 border-[var(--d-light)]/15 px-5 py-6 @3xl:px-10 @3xl:py-8 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t @3xl:border-t-0" : ""} ${i === 2 ? "@3xl:border-l" : ""}`}
            >
              <Icon name={icon} draw className="h-6 w-6 text-[var(--d-primary)]" />
              <span className="d-display min-w-0 text-base uppercase leading-tight [overflow-wrap:anywhere] @3xl:text-lg">{label}</span>
            </li>
          ))}
        </ul>
      );
    case "bento":
      return (
        <div className="bg-[var(--d-soft)] px-2 pb-2 @3xl:px-3 @3xl:pb-3">
          <ul data-motion="stagger" className="grid grid-cols-2 gap-2 @3xl:grid-cols-4 @3xl:gap-3">
            {perks.map(([icon, label]) => (
              <li key={label} className="flex items-center gap-3 rounded-[1.5rem] bg-[var(--d-bg)] p-4 text-sm font-medium @3xl:p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--d-soft)] text-[var(--d-ink)]">
                  <Icon name={icon} draw className="h-5 w-5" />
                </span>
                <span className="min-w-0 hyphens-auto [overflow-wrap:anywhere]">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "magazine":
      return (
        <ul data-motion="stagger" className="mx-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-[var(--d-fg)]/15 py-5 text-center @3xl:mx-12 @3xl:gap-x-10">
          {perks.map(([, label], i) => (
            <li key={label} className="flex items-center gap-6 @3xl:gap-10">
              {i > 0 ? (
                <span className="text-[var(--d-muted)]" aria-hidden="true">
                  ✦
                </span>
              ) : null}
              <span className="d-display text-lg italic @3xl:text-xl">{label}</span>
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <ul data-motion="stagger" className="grid grid-cols-2 border-y border-[var(--d-fg)]/10 @3xl:grid-cols-4">
          {perks.map(([icon, label], i) => (
            <li
              key={label}
              className={`flex flex-col gap-4 border-[var(--d-fg)]/10 px-5 py-6 @3xl:px-12 @3xl:py-8 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t @3xl:border-t-0" : ""} ${i === 2 ? "@3xl:border-l" : ""}`}
            >
              <span className="flex items-center justify-between text-[var(--d-ink)]">
                <Icon name={icon} draw className="h-6 w-6" />
                <span className="text-xs tabular-nums text-[var(--d-muted)]">0{i + 1}</span>
              </span>
              <span className="min-w-0 text-sm font-medium hyphens-auto [overflow-wrap:anywhere]">{label}</span>
            </li>
          ))}
        </ul>
      );
  }
}
