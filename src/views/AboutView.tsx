import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FillText } from "@/components/Fill";
import { ArrowCircle } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { Reveal, Stagger } from "@/components/motion";
import { getContent } from "@/content";
import { brand } from "@/content/brand";
import { href, type Lang } from "@/lib/routes";
import { btnArrow, card, container } from "@/lib/ui";

// Om oss: hvem som står bak (Senay), hvorfor Frontdor finnes og hvordan vi jobber.
// Tekstene står i content/<språk>.ts (about). Tomrom («[fyll inn: …]») vises med FillText.

/** Kort overskrift med en sølvstrek foran (pynt, så sølv er greit også på hvitt). */
function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-medium ${light ? "text-silver" : "text-ink-muted"}`}>
      <span className="h-px w-10 bg-silver" aria-hidden="true" />
      {children}
    </p>
  );
}

export function AboutView({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const { about } = c;
  return (
    <>
      {/* Toppen: Senays stemme og portrettet (eller et mørkeblått felt til bildet kommer). */}
      <section aria-labelledby="side-tittel" className="relative overflow-hidden border-b border-line">
        <div className={`${container} grid gap-12 py-12 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-28`}>
          <div className="lg:col-span-7">
            <div className="hero-in">
              <Kicker>{about.kicker}</Kicker>
            </div>
            <h1
              id="side-tittel"
              className="hero-in mt-6 max-w-3xl text-balance font-display text-[2.4rem] leading-[1.06] tracking-tight sm:text-6xl sm:leading-[1.04] lg:text-7xl"
            >
              {about.heading}
            </h1>
            <p className="hero-in hero-in-3 mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-muted sm:mt-8 sm:text-xl">{about.lead}</p>
            <div className="hero-in hero-in-4 mt-9">
              <Link href={href(lang, "contact")} className={btnArrow}>
                {c.ui.getInTouch}
                <ArrowCircle />
              </Link>
            </div>
          </div>

          <div className="hero-in hero-in-2 lg:col-span-5">
            {brand.portrait ? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
                <Image src={brand.portrait} alt={about.portraitAlt} fill preload sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
              </div>
            ) : (
              <figure className="relative flex aspect-[5/4] flex-col justify-between overflow-hidden rounded-3xl bg-navy p-8 text-cream sm:aspect-[4/5] sm:p-10">
                {/* Dørkarmen: tynne sølvstreker som rammer inn feltet, slik døra rammer inn logoen. */}
                <svg aria-hidden="true" className="absolute inset-y-0 right-8 h-full w-2/5 text-silver/30 sm:right-10" preserveAspectRatio="none" viewBox="0 0 100 100" fill="none">
                  <path d="M0 100V12h100v88" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                </svg>
                <Logo variant="symbol" tone="light" alt="" className="relative h-16 w-auto self-start sm:h-20" />
                <figcaption className="relative">
                  <span className="block font-display text-3xl tracking-tight sm:text-4xl">Senay</span>
                  <span className="mt-1 block text-sm text-cream-muted">{about.portraitCaption}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {/* Hvorfor Frontdor finnes: døra som førsteinntrykket. */}
      <section aria-labelledby="formal-tittel" className="relative overflow-hidden bg-navy py-16 text-cream sm:py-28">
        <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
          <Reveal className="lg:col-span-7">
            <Kicker light>{about.purpose.kicker}</Kicker>
            <h2 id="formal-tittel" className="mt-6 text-balance font-display text-[2.15rem] leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.04]">
              {about.purpose.title}
            </h2>
          </Reveal>
          <Reveal delay={100} className="space-y-5 text-pretty text-lg leading-relaxed text-cream-muted lg:col-span-5 lg:pt-14">
            {about.purpose.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Hvem står bak: Senay i jeg-form, med fakta ved siden av. */}
      <section aria-labelledby="historie-tittel" className="py-16 sm:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <Reveal className="lg:col-span-7">
            <Kicker>{about.story.kicker}</Kicker>
            <h2 id="historie-tittel" className="mt-6 font-display text-[2.15rem] leading-[1.08] tracking-tight sm:text-5xl">
              {about.story.title}
            </h2>
            <div className="mt-8 space-y-6 text-pretty text-lg leading-relaxed text-navy sm:text-xl">
              {about.story.paragraphs.map((p) => (
                <p key={p}>
                  <FillText text={p} />
                </p>
              ))}
            </div>
            <p className="mt-10 font-display text-3xl tracking-tight text-navy">– {about.story.signature}</p>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5 lg:self-start lg:pt-4">
            <div className={`${card} p-7 sm:p-9`}>
              <h3 className="font-display text-xl tracking-tight">{about.factsTitle}</h3>
              <dl className="mt-6 divide-y divide-line border-t border-line">
                {about.facts.map((f) => (
                  <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                    <dt className="text-sm text-ink-muted">{f.label}</dt>
                    <dd className="font-medium">
                      <FillText text={f.value} />
                    </dd>
                  </div>
                ))}
                <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt className="text-sm text-ink-muted">{about.emailLabel}</dt>
                  <dd className="min-w-0 font-medium">
                    <a href={`mailto:${brand.email}`} className="break-all underline decoration-line underline-offset-4 hover:decoration-navy">
                      {brand.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Slik jobber vi. */}
      <section aria-labelledby="verdier-tittel" className="border-t border-line bg-sand py-16 sm:py-28">
        <div className={container}>
          <h2 id="verdier-tittel" className="font-display text-3xl tracking-tight sm:text-5xl">
            {about.valuesHeading}
          </h2>
          <Stagger as="ol" className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-3">
            {about.values.map((value, i) => (
              <li key={value.title} className={`${card} flex h-full flex-col p-8 sm:p-9`}>
                <span className="font-display text-sm tabular-nums text-ink-muted">0{i + 1}</span>
                <h3 className="mt-10 font-display text-2xl tracking-tight sm:text-3xl">{value.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{value.text}</p>
              </li>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand lang={lang} c={c} />
    </>
  );
}
