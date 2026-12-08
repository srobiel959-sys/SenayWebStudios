import { DemoLink, Icon, OpenLine, Photo, anchor, btn, type DemoCtx } from "../kit";

// Tjenester og priser (#tjenester), i tre varianter etter malen. Mat får en trykt meny i stedet.

function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`flex items-center gap-3 text-sm font-medium ${className}`}>{children}</p>;
}

/** Liste med nummer, navn, beskrivelse og pris (editorial og magazine). Detaljbildet står allerede i
    toppen av disse malene, så overskriften og knappen blir stående ved siden av listen i stedet. */
function ServiceList({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  return (
    <section {...anchor(ctx, "tjenester")} className="grid scroll-mt-24 gap-12 px-5 py-16 @3xl:grid-cols-12 @3xl:gap-10 @3xl:px-12 @3xl:py-28 @5xl:gap-16">
      <div className="@3xl:sticky @3xl:top-24 @3xl:col-span-5 @3xl:self-start">
        <Kicker className="text-[var(--d-ink)]">
          <span className="h-px w-8 bg-current" aria-hidden="true" />
          {c.servicesKicker}
        </Kicker>
        <h2 data-motion="rise" className="d-display d-t-h2 mt-4 text-balance">
          {c.servicesTitle}
        </h2>
        <div className="mt-10 hidden flex-col items-start gap-6 @3xl:flex">
          <DemoLink ctx={ctx} to="#kontakt" className={`${btn} bg-[var(--d-primary)] text-[var(--d-on)]`}>
            {d.cta}
            <Icon name="arrow" className="h-4 w-4" />
          </DemoLink>
          <OpenLine ctx={ctx} className="text-[var(--d-muted)]" />
        </div>
      </div>
      <div className="@3xl:col-span-7">
        <ol data-motion="stagger" className="border-t border-[var(--d-fg)]/12">
          {d.services.map((s, i) => (
            <li key={s.name} className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-1 border-b border-[var(--d-fg)]/12 py-6 @md:grid-cols-[auto_1fr_auto] @3xl:py-8">
              <span className="text-xs tabular-nums text-[var(--d-muted)]">0{i + 1}</span>
              <span className="min-w-0">
                <span className="d-display block text-2xl leading-tight @3xl:text-[2rem]">{s.name}</span>
                {s.desc ? <span className="mt-1.5 block text-sm text-[var(--d-muted)]">{s.desc}</span> : null}
              </span>
              <span className="col-start-2 text-[var(--d-muted)] @md:col-start-3 @md:max-w-[14rem] @md:text-right">{s.price}</span>
            </li>
          ))}
        </ol>
        <DemoLink ctx={ctx} to="#kontakt" className={`${btn} mt-10 bg-[var(--d-primary)] text-[var(--d-on)] @3xl:hidden`}>
          {d.cta}
          <Icon name="arrow" className="h-4 w-4" />
        </DemoLink>
      </div>
    </section>
  );
}

/** Kort i et rutenett, som løfter seg ved hover (bento og poster). */
function ServiceCards({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  const bento = d.template === "bento";
  return (
    <section {...anchor(ctx, "tjenester")} className={`scroll-mt-24 px-5 py-16 @3xl:px-12 @3xl:py-28 ${bento ? "bg-[var(--d-soft)]" : ""}`}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Kicker className={bento ? "text-[var(--d-soft-muted)]" : "text-[var(--d-ink)]"}>{c.servicesKicker}</Kicker>
          <h2 data-motion="rise" className={`d-display d-t-h2 mt-4 text-balance ${d.template === "poster" ? "uppercase" : ""}`}>
            {c.servicesTitle}
          </h2>
        </div>
        <DemoLink ctx={ctx} to="#kontakt" className={`${btn} bg-[var(--d-primary)] text-[var(--d-on)]`}>
          {d.cta}
          <Icon name="arrow" className="h-4 w-4" />
        </DemoLink>
      </div>
      <ul data-motion="stagger" className="mt-12 grid gap-3 @md:grid-cols-2 @3xl:grid-cols-4">
        {d.services.map((s, i) => (
          <li key={s.name} data-fx={ctx.live ? "spotlight" : undefined} className={`d-lift flex min-h-[11rem] flex-col rounded-[1.75rem] p-6 @3xl:min-h-[15rem] ${bento ? "bg-[var(--d-bg)]" : "bg-[var(--d-soft)]"}`}>
            <span className="flex items-center justify-between">
              <span className="text-xs tabular-nums text-[var(--d-muted)]">0{i + 1}</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--d-primary)] text-[var(--d-on)]">
                <Icon name="arrowUp" className="h-4 w-4" />
              </span>
            </span>
            <span className={`d-display mt-auto pt-8 text-2xl leading-tight @3xl:pt-10 ${d.template === "poster" ? "uppercase" : ""}`}>{s.name}</span>
            {s.desc ? <span className="mt-2 text-sm text-[var(--d-muted)]">{s.desc}</span> : null}
            <span className="mt-4 self-start rounded-full border border-[var(--d-fg)]/15 px-3 py-1 text-sm font-medium">{s.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Mørkt bånd med store navn og prisene til høyre (cinematic). */
function ServiceBand({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  return (
    <section {...anchor(ctx, "tjenester")} className="scroll-mt-24 bg-[var(--d-dark)] px-5 py-16 text-[var(--d-light)] @3xl:px-12 @3xl:py-28">
      <div className="grid gap-12 @3xl:grid-cols-12 @3xl:gap-10 @5xl:gap-16">
        <div className="@3xl:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-[var(--d-light)]/70">{c.servicesKicker}</p>
          <h2 data-motion="rise" className="d-display d-t-h2 mt-4 text-balance">
            {c.servicesTitle}
          </h2>
          <ol data-motion="stagger" className="mt-12 border-t border-[var(--d-light)]/15">
            {d.services.map((s) => (
              <li key={s.name} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-[var(--d-light)]/15 py-6">
                <span className="min-w-0">
                  <span className="d-display block text-2xl leading-tight @3xl:text-[2.1rem]">{s.name}</span>
                  {s.desc ? <span className="mt-1.5 block text-sm text-[var(--d-light)]/70">{s.desc}</span> : null}
                </span>
                <span className="text-[var(--d-light)]/80">{s.price}</span>
              </li>
            ))}
          </ol>
          <DemoLink ctx={ctx} to="#kontakt" className={`${btn} mt-10 bg-[var(--d-light)] text-[var(--d-dark)]`}>
            {d.cta}
            <Icon name="arrow" className="h-4 w-4" />
          </DemoLink>
        </div>
        {d.photos.detalj ? (
          <div data-motion="image" className="relative hidden overflow-hidden rounded-[2rem] @3xl:col-span-5 @3xl:block">
            <Photo src={d.photos.detalj} sizes="(min-width: 1024px) 38vw, 100vw" glare={ctx.live} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Trykt meny med prikkede linjer (mat). */
function Menu({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  return (
    <section {...anchor(ctx, "tjenester")} className="scroll-mt-24 px-5 py-16 @3xl:px-12 @3xl:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 @3xl:grid-cols-[1fr_1.25fr] @3xl:gap-20">
        {d.photos.detalj ? (
          <div data-motion="image" className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-[var(--d-soft)]">
            <Photo src={d.photos.detalj} sizes="(min-width: 1024px) 40vw, 100vw" glare={ctx.live} />
          </div>
        ) : null}
        <div>
          <p className="text-center text-sm font-medium italic text-[var(--d-ink)] @3xl:text-left">{c.menuKicker}</p>
          <h2 data-motion="rise" className="d-display d-t-h2 mt-3 text-center @3xl:text-left">
            {c.menuTitle}
          </h2>
          <ul data-motion="stagger" className="mt-10 space-y-7">
            {d.services.map((s) => (
              <li key={s.name}>
                <p className="flex items-baseline gap-3">
                  <span className="d-display min-w-0 text-xl leading-tight @3xl:text-2xl">{s.name}</span>
                  <span className="d-leader" aria-hidden="true" />
                  <span className="max-w-[45%] shrink-0 text-right font-medium">{s.price}</span>
                </p>
                {s.desc ? <p className="mt-1 text-sm italic text-[var(--d-muted)]">{s.desc}</p> : null}
              </li>
            ))}
          </ul>
          <DemoLink ctx={ctx} to="#kontakt" className={`${btn} mt-10 bg-[var(--d-primary)] text-[var(--d-on)]`}>
            {d.cta}
            <Icon name="arrow" className="h-4 w-4" />
          </DemoLink>
        </div>
      </div>
    </section>
  );
}

export function Services({ ctx }: { ctx: DemoCtx }) {
  if (ctx.d.group === "food") return <Menu ctx={ctx} />;
  switch (ctx.d.template) {
    case "bento":
    case "poster":
      return <ServiceCards ctx={ctx} />;
    case "cinematic":
      return <ServiceBand ctx={ctx} />;
    default:
      return <ServiceList ctx={ctx} />;
  }
}
