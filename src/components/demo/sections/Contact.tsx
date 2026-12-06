import { HoursList, anchor, btn, type DemoCtx } from "../kit";

// Kontakt (#kontakt). Skjemaet er bare til visning og sier det selv (c.form.note): eksempelsidene sender
// ingenting. Skjønnhet og helse får «Bestill time» med behandling og tidspunkt (uten kalender og datoer),
// de andre får emne og melding.

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-medium">{children}</p>;
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {items.map((item, i) => (
        <li
          key={item}
          className={`rounded-full px-4 py-2 text-sm ${i === 0 ? "bg-[var(--d-primary)] text-[var(--d-on)]" : "border border-[var(--d-fg)]/15 bg-[var(--d-bg)]"}`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Field({ text, tall = false }: { text: string; tall?: boolean }) {
  return (
    <p className={`mt-3 rounded-2xl border border-[var(--d-fg)]/15 bg-[var(--d-bg)] px-4 py-3 text-[var(--d-muted)] ${tall ? "min-h-24" : ""}`}>
      {text}
    </p>
  );
}

export function Contact({ ctx }: { ctx: DemoCtx }) {
  const { d, c } = ctx;
  const booking = d.group === "beauty" || d.group === "health";
  return (
    <section {...anchor(ctx, "kontakt")} className="grid scroll-mt-24 gap-12 px-5 py-16 @3xl:grid-cols-12 @3xl:gap-10 @3xl:px-12 @3xl:py-28 @5xl:gap-16">
      <div className="@3xl:col-span-5">
        <p className="text-sm font-medium text-[var(--d-ink)]">{c.nav.contact}</p>
        <h2 data-motion="rise" className="d-display d-t-h2 mt-4 text-balance">
          {booking ? d.cta : c.contactTitle}
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--d-muted)]">{booking ? c.bookLead : c.contactLead}</p>
        <div className="mt-10 max-w-sm rounded-[1.5rem] border border-[var(--d-fg)]/12 p-6">
          <p className="flex items-center gap-2.5 font-medium">
            <span className="dm-pulse h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
            {c.hours}
          </p>
          <HoursList hours={d.hours} className="mt-3" />
        </div>
      </div>

      <div className="rounded-[2rem] bg-[var(--d-soft)] p-6 @3xl:col-span-7 @3xl:p-10">
        <Label>{booking ? c.form.treatment : c.form.topic}</Label>
        <Chips items={d.services.map((s) => s.name)} />
        {booking ? (
          <div className="mt-8">
            <Label>{c.form.when}</Label>
            <Chips items={c.form.times} />
          </div>
        ) : null}
        <div className="mt-8">
          <Label>{c.form.name}</Label>
          <Field text={c.form.namePlaceholder} />
        </div>
        {booking ? null : (
          <div className="mt-6">
            <Label>{c.form.message}</Label>
            <Field text={c.form.messagePlaceholder} tall />
          </div>
        )}
        <p className={`${btn} mt-8 w-full bg-[var(--d-primary)] text-[var(--d-on)]`}>{d.cta}</p>
        <p className="mt-4 text-center text-xs text-[var(--d-soft-muted)]">{c.form.note}</p>
      </div>
    </section>
  );
}
