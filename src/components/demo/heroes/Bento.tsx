import { Brand, DemoLink, HeroButtons, HoursList, Icon, NavLinks, Photo, btn, type DemoCtx } from "../kit";

// Bento: ruter med avrundede hjørner på en farget bunn. Tittel, bilde, åpningstider, en pris,
// et detaljbilde og hovedhandlingen, så alt viktig står i første skjerm. Rutene løfter seg ved hover.
// På selve eksempelsiden har tittelruten et rutenett av prikker som viker for pekeren (fx/dotGrid.ts).

export function BentoTop({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  const first = d.services[0];
  return (
    <div className="bg-[var(--d-soft)] p-2 @3xl:p-4">
      <header className="flex items-center justify-between gap-4 rounded-full bg-[var(--d-bg)] py-2 pl-5 pr-2 @3xl:pl-7">
        <Brand ctx={ctx} className="d-display py-2 text-lg @3xl:text-xl" />
        <NavLinks ctx={ctx} className="text-[var(--d-muted)]" />
        <DemoLink ctx={ctx} to="#kontakt" className={`${btn} hidden bg-[var(--d-primary)] px-5 text-[var(--d-on)] @md:inline-flex`}>
          {d.cta}
        </DemoLink>
      </header>

      <section className="mt-2 grid gap-2 @3xl:mt-3 @3xl:grid-cols-12 @3xl:gap-3">
        <div className="bento-tile relative isolate flex flex-col overflow-hidden rounded-[1.75rem] bg-[var(--d-bg)] p-6 @3xl:col-span-7 @3xl:rounded-[2rem] @3xl:p-12">
          {ctx.backdrop}
          <p className="dm-rise inline-flex items-center gap-2 self-start rounded-full border border-[var(--d-fg)]/12 px-3 py-1.5 text-xs font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--d-primary)]" aria-hidden="true" />
            {d.tagline}
          </p>
          <h1 className={`dm-rise dm-d1 d-display mt-10 text-balance @3xl:mt-14 ${d.title.length > 46 ? "d-t-bento-long" : "d-t-bento"}`}>{d.title}</h1>
          <p className="dm-rise dm-d2 mt-5 max-w-md text-lg leading-relaxed text-[var(--d-muted)]">{d.text}</p>
          <HeroButtons
            ctx={ctx}
            className="dm-rise dm-d3 mt-8"
            main="bg-[var(--d-primary)] text-[var(--d-on)]"
            second="bg-[var(--d-soft)] hover:bg-[var(--d-fg)]/10"
          />
        </div>

        <div className="dm-rise dm-d2 relative min-h-[17rem] overflow-hidden rounded-[1.75rem] bg-[var(--d-dark)] @3xl:col-span-5 @3xl:min-h-0 @3xl:rounded-[2rem]">
          <Photo src={d.photos.hero} focus={d.focus} preload={ctx.preload} sizes="(min-width: 1024px) 40vw, 100vw" className="dm-kenburns" glare={ctx.live} />
          <span className="absolute bottom-4 left-4 rounded-full bg-[var(--d-bg)]/92 px-3.5 py-1.5 text-xs font-medium text-[var(--d-fg)] backdrop-blur">
            {d.label}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 @3xl:col-span-12 @3xl:grid-cols-4 @3xl:gap-3">
          <div
            data-fx={ctx.live ? "spotlight" : undefined}
            className="bento-tile fx-spot-current dm-rise dm-d3 flex flex-col justify-between rounded-[1.5rem] bg-[var(--d-primary)] p-5 text-[var(--d-on)] @3xl:rounded-[1.75rem] @3xl:p-6"
          >
            <p className="flex items-center gap-2 text-sm font-medium">
              <span className="dm-pulse h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
              {c.hours}
            </p>
            <HoursList hours={d.hours.slice(0, 2)} muted="" className="mt-4 text-xs @3xl:text-sm" />
          </div>
          {first ? (
            <DemoLink
              ctx={ctx}
              to="#tjenester"
              fx="spotlight"
              className="bento-tile dm-rise dm-d3 flex flex-col justify-between rounded-[1.5rem] bg-[var(--d-bg)] p-5 @3xl:rounded-[1.75rem] @3xl:p-6"
            >
              <span className="text-sm text-[var(--d-muted)]">{first.name}</span>
              <span className="d-display mt-6 text-2xl leading-tight @3xl:text-3xl">{first.price}</span>
            </DemoLink>
          ) : null}
          <div className="bento-tile dm-rise dm-d4 relative hidden min-h-[11rem] overflow-hidden rounded-[1.75rem] bg-[var(--d-dark)] @3xl:block">
            <Photo src={d.photos.detalj} sizes="22vw" glare={ctx.live} />
          </div>
          <DemoLink
            ctx={ctx}
            to="#kontakt"
            fx="spotlight"
            className="bento-tile fx-spot-current dm-rise dm-d4 group col-span-2 flex items-end justify-between gap-4 rounded-[1.5rem] bg-[var(--d-dark)] p-5 text-[var(--d-light)] @3xl:col-span-1 @3xl:rounded-[1.75rem] @3xl:p-6"
          >
            <span className="d-display text-2xl leading-tight @3xl:text-3xl">{d.cta}</span>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--d-light)] text-[var(--d-dark)]">
              <Icon name="arrowUp" className="h-5 w-5" />
            </span>
          </DemoLink>
        </div>
      </section>
    </div>
  );
}
