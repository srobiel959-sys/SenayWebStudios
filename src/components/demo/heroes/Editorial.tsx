import { Brand, DemoLink, HeroButtons, NavLinks, OpenLine, Photo, btn, type DemoCtx } from "../kit";

// Redaksjonell: rolig tekstspalte, et høyt bildeutsnitt med et lite detaljbilde over kanten,
// og tynne kolonnelinjer i bakgrunnen (som en trykt side). På selve eksempelsiden stiger et lavt,
// rolig nordlys i pastell nedenfra (fx/aurora.ts).

export function EditorialTop({ ctx }: { ctx: DemoCtx }) {
  const { d } = ctx;
  return (
    <>
      <header className="flex items-center justify-between gap-4 border-b border-[var(--d-fg)]/10 px-5 py-4 @3xl:px-12 @3xl:py-5">
        <Brand ctx={ctx} className="d-display text-xl @3xl:text-2xl" />
        <NavLinks ctx={ctx} className="text-[var(--d-muted)]" />
        <DemoLink ctx={ctx} to="#kontakt" className={`${btn} hidden bg-[var(--d-primary)] px-5 text-[var(--d-on)] @md:inline-flex`}>
          {d.cta}
        </DemoLink>
      </header>

      <section className="ed-lines relative isolate grid gap-12 px-5 pb-14 pt-10 @3xl:grid-cols-12 @3xl:items-center @3xl:gap-12 @3xl:px-12 @3xl:py-16">
        {ctx.backdrop}
        <div className="relative @3xl:col-span-6">
          <p className="dm-rise flex items-center gap-3 text-sm font-medium text-[var(--d-ink)]">
            <span className="h-px w-8 bg-current" aria-hidden="true" />
            {d.tagline}
          </p>
          <h1 className={`dm-rise dm-d1 d-display mt-5 text-balance ${d.title.length > 46 ? "d-t-hero-long" : "d-t-hero"}`}>{d.title}</h1>
          <p className="dm-rise dm-d2 mt-6 max-w-md text-lg leading-relaxed text-[var(--d-muted)]">{d.text}</p>
          <HeroButtons
            ctx={ctx}
            className="dm-rise dm-d3 mt-8"
            main="bg-[var(--d-primary)] text-[var(--d-on)]"
            second="border border-[var(--d-fg)]/15 hover:border-[var(--d-fg)]/35"
          />
          <OpenLine ctx={ctx} className="dm-rise dm-d3 mt-7 text-[var(--d-muted)]" />
        </div>

        <div className="dm-rise dm-d2 relative @3xl:col-span-6">
          <div className="ed-photo relative aspect-[4/5] overflow-hidden bg-[var(--d-soft)] @3xl:aspect-square">
            <Photo src={d.photos.hero} focus={d.focus} preload={ctx.preload} sizes="(min-width: 1024px) 45vw, 100vw" className="dm-kenburns" glare={ctx.live} />
          </div>
          {d.photos.detalj ? (
            <div className="absolute -bottom-6 -left-3 aspect-square w-[34%] overflow-hidden rounded-[1.25rem] border-[6px] border-[var(--d-bg)] bg-[var(--d-soft)] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)] @3xl:-left-10 @3xl:w-[38%] @3xl:rounded-[1.75rem]">
              <Photo src={d.photos.detalj} sizes="(min-width: 1024px) 18vw, 34vw" glare={ctx.live} />
            </div>
          ) : null}
          {d.services[0] ? (
            <p className="absolute right-3 top-3 rounded-full bg-[var(--d-bg)]/92 px-4 py-2 text-xs font-medium shadow-sm backdrop-blur @3xl:right-5 @3xl:top-5">
              {d.services[0].name} · <span className="text-[var(--d-muted)]">{d.services[0].price}</span>
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}
