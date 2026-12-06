import { DemoLink, Icon, Photo, type DemoCtx } from "../kit";

// Katalogkort for butikk, med «Spør om varen» i stedet for handlekurv (Frontdor selger ikke nettbutikk).

export function Catalogue({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  // Tre bilder til fire kort: det tredje er et fargekort med navnet, det fjerde et utsnitt av toppbildet.
  const photos: ([string | undefined, string | undefined] | null)[] = [
    [d.photos.detalj, undefined],
    [d.photos.om, undefined],
    null,
    [d.photos.hero, "85% 50%"],
  ];
  return (
    <section className="px-5 py-16 @3xl:px-12 @3xl:py-28">
      <h2 data-motion="rise" className="d-display d-t-h2 text-balance">
        {c.catalogue.title}
      </h2>
      <ul data-motion="stagger" className="mt-12 grid gap-x-4 gap-y-10 @md:grid-cols-2 @3xl:grid-cols-4">
        {d.services.map((s, i) => {
          const photo = photos[i % 4];
          return (
          <li key={s.name} className="group">
            {photo ? (
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[var(--d-soft)]">
                <Photo
                  src={photo[0]}
                  focus={photo[1]}
                  sizes="(min-width: 1024px) 23vw, 50vw"
                  className="transition-transform duration-300 ease-calm group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </div>
            ) : (
              <div className="relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-[var(--d-primary)] p-6 text-[var(--d-on)]" aria-hidden="true">
                <Icon name="star" className="h-6 w-6" />
                <span className="d-display text-[2.5rem] leading-[1.02] @3xl:text-[3rem]">{s.name}</span>
              </div>
            )}
            <p className="d-display mt-4 text-xl leading-tight">{s.name}</p>
            {s.desc ? <p className="mt-1 text-sm text-[var(--d-muted)]">{s.desc}</p> : null}
            <p className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="text-[var(--d-muted)]">{s.price}</span>
              <DemoLink ctx={ctx} to="#kontakt" className="d-underline inline-flex min-h-11 items-center gap-1.5 font-medium">
                {c.catalogue.ask}
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </DemoLink>
            </p>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
