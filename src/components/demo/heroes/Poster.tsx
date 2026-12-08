import { Brand, DemoLink, HeroButtons, Icon, NavLinks, Photo, btn, fitSize, letterWidth, type DemoCtx } from "../kit";

// Plakat: hele toppen i primærfargen, navnet så stort at det fyller bredden, en bred bildestripe
// og et rundt merke med hovedhandlingen. Energi, for bransjer som vil synes.

export function PosterTop({ ctx }: { ctx: DemoCtx }) {
  const { d } = ctx;
  return (
    <section className="relative isolate overflow-hidden bg-[var(--d-primary)] text-[var(--d-on)]">
      {ctx.backdrop}
      <header className="flex items-center justify-between gap-4 px-5 py-4 @3xl:px-12 @3xl:py-6">
        <Brand ctx={ctx} caret={false} className="text-sm font-semibold uppercase tracking-[0.2em]" />
        <NavLinks ctx={ctx} />
        <DemoLink ctx={ctx} to="#kontakt" className={`${btn} hidden bg-[var(--d-on)] px-5 text-[var(--d-primary)] @md:inline-flex`}>
          {d.cta}
        </DemoLink>
      </header>

      {/* Navnet er pynt her (det står også i menyen), så skjermlesere hopper over det. */}
      <p
        aria-hidden="true"
        className="dm-rise d-display poster-name px-4 uppercase @3xl:px-10"
        style={{ fontSize: fitSize(d.name, { max: 24, width: 84, em: letterWidth[d.display].upper }) }}
      >
        {d.name}
        {ctx.caret ? <span className="build-caret" /> : null}
      </p>

      <div className="grid gap-10 px-5 pb-12 pt-8 @3xl:grid-cols-12 @3xl:items-end @3xl:gap-10 @3xl:px-12 @3xl:pb-14 @3xl:pt-10">
        <div className="@3xl:col-span-5">
          <p className="dm-rise dm-d1 text-xs font-semibold uppercase tracking-[0.24em]">{d.tagline}</p>
          <h1 className="dm-rise dm-d1 d-display mt-3 text-balance text-[2rem] leading-[1.04] @3xl:text-[2.75rem]">{d.title}</h1>
          <p className="dm-rise dm-d2 mt-4 max-w-md leading-relaxed">{d.text}</p>
          <HeroButtons
            ctx={ctx}
            className="dm-rise dm-d3 mt-7"
            main="bg-[var(--d-on)] text-[var(--d-primary)]"
            second="border border-current/30 hover:border-current/60"
          />
        </div>
        <div className="dm-rise dm-d2 relative @3xl:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-[var(--d-dark)] @3xl:aspect-[2/1] @3xl:rounded-[2rem]">
            <Photo src={d.photos.hero} focus={d.focus} preload={ctx.preload} sizes="(min-width: 1024px) 55vw, 100vw" className="dm-kenburns" glare={ctx.live} />
          </div>
          <DemoLink
            ctx={ctx}
            to="#kontakt"
            label={d.cta}
            className="poster-badge d-press absolute -top-9 right-4 grid aspect-square w-[5.75rem] place-items-center rounded-full bg-[var(--d-dark)] text-[var(--d-light)] @3xl:-left-11 @3xl:-top-11 @3xl:right-auto @3xl:w-32"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <path id={`badge-${d.slug}`} d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
              </defs>
              <text className="fill-current text-[9.5px] font-semibold uppercase tracking-[0.22em]">
                <textPath href={`#badge-${d.slug}`}>
                  {d.cta} · {d.cta} ·
                </textPath>
              </text>
            </svg>
            <Icon name="arrowUp" className="h-6 w-6 @3xl:h-8 @3xl:w-8" />
          </DemoLink>
        </div>
      </div>
    </section>
  );
}
