import { Brand, DemoLink, HeroButtons, HoursList, NavLinks, OpenLine, Photo, accentTitle, brightness, btn, contrast, type DemoCtx } from "../kit";

// Filmatisk: bildet fra kant til kant med menyen oppå, en stor tittel nede til venstre og en
// frostet brikke med åpningstidene. Mørk og varm, med mye luft. På selve eksempelsiden faller myke
// lysstråler inn oppe fra høyre, mellom bildet og skyggen (fx/lightRays.ts).

const serif = new Set(["bodoni", "instrument", "fraunces"]);

export function CinematicTop({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  const dark = brightness(d.theme.fg) < brightness(d.theme.bg) ? d.theme.fg : d.theme.bg;
  // Primærfargen på knappen bare når den skiller seg fra det mørke bildet, ellers hvit.
  const usePrimary = contrast(d.theme.primary, dark) >= 3;
  const main = usePrimary ? "bg-[var(--d-primary)] text-[var(--d-on)]" : "bg-white text-[var(--d-dark)]";
  return (
    <section className="cin relative isolate flex flex-col overflow-hidden bg-[var(--d-dark)] text-white">
      <Photo src={d.photos.hero} focus={d.focus} preload={ctx.preload} sizes="100vw" className="dm-kenburns -z-20" />
      {ctx.backdrop}
      <div className="cin-shade absolute inset-0 -z-10" aria-hidden="true" />

      <header className="flex items-center justify-between gap-4 px-5 py-5 @3xl:px-12 @3xl:py-7">
        <Brand ctx={ctx} className="d-display text-xl @3xl:text-2xl" />
        <NavLinks ctx={ctx} className="text-white/80" />
        <DemoLink ctx={ctx} to="#kontakt" className={`${btn} hidden border border-white/40 px-5 hover:bg-white/10 @md:inline-flex`}>
          {d.cta}
        </DemoLink>
      </header>

      <div className="mt-auto grid gap-8 px-5 pb-9 pt-28 @3xl:grid-cols-[1fr_auto] @3xl:items-end @3xl:gap-16 @3xl:px-12 @3xl:pb-12">
        <div className="max-w-[54rem]">
          <p className="dm-rise text-xs font-medium uppercase tracking-[0.32em] text-white/80">{d.tagline}</p>
          <h1 className="dm-rise dm-d1 d-display d-t-mega mt-5 text-balance">{serif.has(d.display) ? accentTitle(d.title) : d.title}</h1>
          <p className="dm-rise dm-d2 mt-6 max-w-lg text-lg leading-relaxed text-white/85">{d.text}</p>
          <HeroButtons
            ctx={ctx}
            className="dm-rise dm-d3 mt-8"
            main={main}
            second="border border-white/35 text-white hover:bg-white/10"
          />
          <OpenLine ctx={ctx} className="dm-rise dm-d3 mt-6 text-white/85 @3xl:hidden" />
        </div>
        <div className="dm-rise dm-d4 hidden w-72 rounded-[1.75rem] border border-white/20 bg-white/10 p-6 backdrop-blur-xl @3xl:block">
          <p className="flex items-center gap-2.5 font-medium">
            <span className="dm-pulse h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
            {c.hours}
          </p>
          <HoursList hours={d.hours} muted="text-white/75" className="mt-3" />
        </div>
      </div>
    </section>
  );
}
