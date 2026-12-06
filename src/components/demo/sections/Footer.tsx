import { DemoLink, HoursList, Icon, btn, fitSize, letterWidth, type DemoCtx } from "../kit";

// Bunnen: navnet, tjenestene, åpningstidene og snarveier, og navnet stort som avslutning.
// Merket om at bedriften er oppdiktet står alltid nederst.

export function Footer({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  const links: [string, string][] = [
    ["#tjenester", d.group === "food" ? c.menuTitle : c.nav.services],
    ["#om-oss", c.nav.about],
    ["#kontakt", c.nav.contact],
  ];
  return (
    <footer className="overflow-hidden bg-[var(--d-dark)] px-5 pb-8 pt-16 text-[var(--d-light)] @3xl:px-12 @3xl:pt-24">
      <div className="grid gap-10 @md:grid-cols-2 @3xl:grid-cols-12">
        <div className="@3xl:col-span-4">
          <p className="d-display text-3xl leading-tight [overflow-wrap:anywhere]">{d.name}</p>
          <p className="mt-2 text-sm text-[var(--d-light)]/75">{d.tagline}</p>
          <DemoLink ctx={ctx} to="#kontakt" className={`${btn} mt-6 bg-[var(--d-light)] text-[var(--d-dark)]`}>
            {d.cta}
            <Icon name="arrow" className="h-4 w-4" />
          </DemoLink>
        </div>
        <div className="@3xl:col-span-3">
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--d-light)]/75">{c.footer.services}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {d.services.map((s) => (
              <li key={s.name}>{s.name}</li>
            ))}
          </ul>
        </div>
        <div className="@3xl:col-span-3">
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--d-light)]/75">{c.footer.hours}</h3>
          <HoursList hours={d.hours} muted="text-[var(--d-light)]/75" className="mt-2" />
        </div>
        <div className="@3xl:col-span-2">
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--d-light)]/75">{c.footer.pages}</h3>
          <ul className="mt-2 text-sm">
            {links.map(([to, label]) => (
              <li key={to}>
                <DemoLink ctx={ctx} to={to} className="d-underline inline-flex min-h-11 items-center">
                  {label}
                </DemoLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Det store navnet er pynt (navnet står også under). Teksten ligger i ::before, så skjermlesere
          og kontrastsjekken hopper over den. */}
      <p
        aria-hidden="true"
        data-text={d.name}
        className="d-display mt-16 whitespace-nowrap pb-[0.14em] leading-[0.9] text-[var(--d-light)]/15 before:content-[attr(data-text)] @3xl:mt-24"
        style={{ fontSize: fitSize(d.name, { max: 24, min: 2, width: 86, em: letterWidth[d.display].normal, oneLine: true }) }}
      />

      <div className="mt-8 flex flex-col gap-1 border-t border-[var(--d-light)]/15 pt-6 text-xs text-[var(--d-light)]/80 @md:flex-row @md:justify-between">
        <span>© {d.name}</span>
        <span>{ctx.fictional}</span>
      </div>
    </footer>
  );
}

/** Klebrig handlingslinje på mobil. «Ring oss» går til kontaktseksjonen: eksemplene har ingen telefonnumre. */
export function StickyBar({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  return (
    <div className="sticky bottom-0 z-10 flex gap-2 border-t border-[var(--d-fg)]/10 bg-[var(--d-bg)]/95 p-3 backdrop-blur @md:hidden">
      <DemoLink ctx={ctx} to="#kontakt" className={`${btn} flex-1 border border-[var(--d-fg)]/20`}>
        <Icon name="phone" className="h-4 w-4" />
        {c.call}
      </DemoLink>
      <DemoLink ctx={ctx} to="#kontakt" className={`${btn} flex-1 bg-[var(--d-primary)] text-[var(--d-on)]`}>
        {d.cta}
      </DemoLink>
    </div>
  );
}
