import { Photo, anchor, type DemoCtx } from "../kit";

// Om oss (#om-oss): bildet til venstre og teksten satt stort som et sitat, signert med navnet.

export function About({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  return (
    <section {...anchor(ctx, "om-oss")} className="scroll-mt-24 bg-[var(--d-soft)] px-5 py-16 @3xl:px-12 @3xl:py-28">
      <div className={`grid gap-12 @3xl:gap-10 @5xl:gap-20 ${d.photos.om ? "@3xl:grid-cols-12 @3xl:items-center" : ""}`}>
        {d.photos.om ? (
          <div data-motion="image" className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[var(--d-bg)] @3xl:col-span-5">
            <Photo src={d.photos.om} sizes="(min-width: 1024px) 38vw, 100vw" glare={ctx.live} />
          </div>
        ) : null}
        <figure className="@3xl:col-span-7">
          <p className="text-sm font-medium text-[var(--d-soft-muted)]">{c.aboutTitle}</p>
          <span className="d-display mt-6 block text-7xl leading-[0.6] text-[var(--d-primary)]" aria-hidden="true">
            “
          </span>
          <blockquote data-motion="rise" className="d-display d-t-quote mt-2 max-w-[44rem] text-balance">
            {d.about}
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-3 text-sm font-medium">
            <span className="h-px w-8 bg-current" aria-hidden="true" />
            {d.name}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
