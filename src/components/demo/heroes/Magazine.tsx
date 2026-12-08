import { Brand, HeroButtons, NavLinks, Photo, accentTitle, fitSize, type DemoCtx } from "../kit";

// Magasin: sentrert masthead med navnet mellom to linjer, en overskrift med kursivt sluttord,
// og bildene som en bue og en sirkel på hver side av teksten. På selve eksempelsiden bølger myk
// silke i primærfargens kulør bak alt (fx/silk.ts).

export function MagazineTop({ ctx }: { ctx: DemoCtx }) {
  const { d } = ctx;
  return (
    <div className="relative isolate">
      {ctx.backdrop}
      <header className="px-5 pt-5 @3xl:px-12 @3xl:pt-6">
        <div className="flex min-h-6 items-center justify-between gap-4 text-xs font-medium uppercase tracking-[0.2em] text-[var(--d-muted)]">
          <span>{d.label}</span>
          <NavLinks ctx={ctx} className="gap-7 text-xs" />
        </div>
        <div className="mt-4 border-y border-[var(--d-fg)]/15 py-3 text-center @3xl:mt-5 @3xl:py-4">
          <p className="d-display leading-[1.05]" style={{ fontSize: fitSize(d.name, { max: 7.5, min: 2.4, width: 88, em: 0.5 }) }}>
            <Brand ctx={ctx} />
          </p>
        </div>
      </header>

      <section className="grid items-center gap-10 px-5 pb-14 pt-10 @3xl:grid-cols-[1fr_1.7fr_1fr] @3xl:gap-12 @3xl:px-12 @3xl:pb-16 @3xl:pt-12">
        <div className="text-center @3xl:order-2">
          <p className="dm-rise text-sm font-medium text-[var(--d-ink)]">{d.tagline}</p>
          <h1 className="dm-rise dm-d1 d-display d-t-mag mx-auto mt-4 text-balance">{accentTitle(d.title)}</h1>
          <p className="dm-rise dm-d2 mx-auto mt-6 max-w-md text-lg leading-relaxed text-[var(--d-muted)]">{d.text}</p>
          <HeroButtons
            ctx={ctx}
            className="dm-rise dm-d3 mt-8 justify-center"
            main="bg-[var(--d-primary)] text-[var(--d-on)]"
            second="border border-[var(--d-fg)]/15 hover:border-[var(--d-fg)]/35"
          />
        </div>

        <div className="dm-rise dm-d2 relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] bg-[var(--d-soft)] @3xl:order-1 @3xl:rounded-b-[2rem]">
          <Photo src={d.photos.hero} focus={d.focus} preload={ctx.preload} sizes="(min-width: 1024px) 26vw, 100vw" className="dm-kenburns" glare={ctx.live} />
        </div>

        <div className="dm-rise dm-d3 relative hidden @3xl:order-3 @3xl:block">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-[var(--d-soft)]">
            <Photo src={d.photos.om} sizes="26vw" glare={ctx.live} />
          </div>
          <div className="absolute -bottom-8 -left-10 aspect-square w-[55%] overflow-hidden rounded-full border-[6px] border-[var(--d-bg)] bg-[var(--d-soft)]">
            <Photo src={d.photos.detalj} sizes="14vw" glare={ctx.live} />
          </div>
        </div>
      </section>
    </div>
  );
}
