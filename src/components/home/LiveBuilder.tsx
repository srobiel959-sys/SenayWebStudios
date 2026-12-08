"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Content } from "@/content";
import type { DemoCopy } from "@/content/demo-copy";
import { demoGroups, type DemoView } from "@/content/demo-groups";
import type { Lang } from "@/lib/routes";
import { saveSketch } from "@/lib/sketch";
import { btnArrow } from "@/lib/ui";
import { DemoPreview } from "../demo/DemoPreview";
import { PreviewBar } from "../demo/PreviewBar";
import { ScaledPreview } from "../demo/ScaledPreview";
import { ArrowCircle } from "../Icons";

// «Din nettside, live»: kunden skriver inn bedriftsnavnet og velger bransje, og ser
// sin egen nettside med en gang. «Bygg nettsiden min» spiller av byggingen på nytt
// og viser veien videre til kontaktskjemaet, ferdig utfylt.

const MAX_NAME = 40;
/** Tid per byggesteg. */
const STEP_MS = 420;

/** Toppdomene og «din bedrift» i adressefeltet, per språk. */
const address: Record<Lang, { tld: string; fallback: string }> = {
  no: { tld: "no", fallback: "dinbedrift" },
  en: { tld: "no", fallback: "yourbusiness" },
  sv: { tld: "se", fallback: "dittforetag" },
  da: { tld: "dk", fallback: "ditfirma" },
  fi: { tld: "fi", fallback: "yrityksesi" },
};

/** «Bjørn Rør AS» → «bjornror.no»: brukes i adressefeltet i forhåndsvisningen. */
export function domainFor(name: string, lang: Lang = "no") {
  const base = name
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/å/g, "a")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    // Selskapsformer: norske (AS, ENK …), svenske (AB, HB), danske (ApS, A/S, IVS) og finske (Oy, Tmi, Ky).
    .replace(/\b(as|asa|ans|da|enk|ab|hb|kb|aps|ivs|oy|oyj|tmi|ky|ay)\b/g, "")
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 30);
  return `${base || address[lang].fallback}.${address[lang].tld}`;
}

type Labels = Content["builder"];

export function LiveBuilder({
  lang,
  items,
  copy,
  labels,
  fictionalLabel,
  exampleBadge,
  contactPath,
}: {
  lang: Lang;
  /** Alle eksemplene, ferdig oversatt på serveren (demoViews). Byggeren laster aldri demos.ts selv. */
  items: DemoView[];
  /** Den faste teksten i eksemplene på språket (demoCopy). */
  copy: DemoCopy;
  labels: Labels;
  fictionalLabel: string;
  /** «Eksempel» i nettleserlinja. */
  exampleBadge: string;
  contactPath: string;
}) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState(items[0].slug);
  const [run, setRun] = useState(0);
  const [stage, setStage] = useState(-1);
  const [typing, setTyping] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const previewRef = useRef<HTMLDivElement>(null);
  const ids = useId();

  // Stopp byggeanimasjonen hvis komponenten forsvinner.
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Staging: mens byggingen pågår, tones resten av toppen ned (.hero-dim i globals.css).
  const building = stage >= 0 && stage < labels.steps.length - 1;
  useEffect(() => {
    const section = previewRef.current?.closest("section");
    if (!section) return;
    if (building) section.setAttribute("data-building", "");
    else section.removeAttribute("data-building");
    return () => section.removeAttribute("data-building");
  }, [building]);

  const chosen = items.find((d) => d.slug === slug) ?? items[0];
  const shownName = name.trim() || labels.fallbackName;
  const demo = { ...chosen, name: shownName };
  const done = stage >= labels.steps.length - 1;

  // Peak-end: på lave skjermer kan knappen havne under kanten når siden står ferdig. Den
  // scrolles da så vidt inn, men bare hvis rammen fortsatt er i bildet (ingen trekking tilbake).
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = doneRef.current;
    const frame = panel?.closest(".build-frame");
    if (!panel || !frame) return;
    const f = frame.getBoundingClientRect();
    const p = panel.getBoundingClientRect();
    if (f.top < innerHeight && f.bottom > 0 && p.bottom > innerHeight) {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      panel.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
    }
  }, [done, run]);
  // Rammen retter seg ut fra perspektivet så snart kunden tar byggeren i bruk.
  const active = typing || name !== "" || stage >= 0;
  const contactHref = `${contactPath}?${new URLSearchParams({ bedrift: name.trim(), bransje: chosen.phrase }).toString()}`;

  function build(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    timers.current.forEach(clearTimeout);
    // Huskes i nettleseren, så navnet kan vises igjen lenger ned og i kontaktskjemaet (src/lib/sketch.ts).
    saveSketch({ name, industry: chosen.phrase, lang });
    setRun((r) => r + 1);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStage(labels.steps.length - 1);
    } else {
      setStage(0);
      // Under 2 sekunder totalt: raskt nok til å holde på oppmerksomheten.
      timers.current = labels.steps.slice(1).map((_, i) => setTimeout(() => setStage(i + 1), STEP_MS * (i + 1)));
    }
    previewRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className="w-full">
      <form
        onSubmit={build}
        className="mx-auto flex w-full max-w-3xl flex-col gap-3 rounded-[1.75rem] border border-line bg-white p-2 text-left shadow-[0_24px_60px_-30px_rgba(7,24,49,0.35)] sm:flex-row sm:items-center sm:rounded-full"
      >
        <label htmlFor={`${ids}-navn`} className="px-5 pt-2 text-xs font-medium text-ink-muted sm:sr-only">
          {labels.nameLabel}
        </label>
        <input
          id={`${ids}-navn`}
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, MAX_NAME))}
          onFocus={() => setTyping(true)}
          onBlur={() => setTyping(false)}
          maxLength={MAX_NAME}
          autoComplete="organization"
          placeholder={labels.namePlaceholder}
          className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-3 text-base text-navy placeholder:text-ink-muted focus:bg-sand/60 sm:text-lg"
        />
        <label htmlFor={`${ids}-bransje`} className="px-5 text-xs font-medium text-ink-muted sm:sr-only">
          {labels.industryLabel}
        </label>
        <select
          id={`${ids}-bransje`}
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="rounded-full border border-line bg-sand/60 px-4 py-3 text-navy sm:max-w-[13rem]"
        >
          {demoGroups.map((g) => (
            <optgroup key={g.key} label={g[lang]}>
              {items
                .filter((d) => d.group === g.key)
                .map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.label}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        <button type="submit" className={`${btnArrow} shrink-0`}>
          {labels.build}
          <ArrowCircle />
        </button>
      </form>

      <div ref={previewRef} className="mx-auto mt-8 max-w-5xl scroll-mt-28 sm:mt-14">
        <p className="sr-only" aria-live="polite">
          {labels.srPreview.replace("{navn}", shownName)}
          {stage >= 0 ? ` ${labels.steps[stage]}` : ""}
        </p>
        <div
          data-active={active ? "" : undefined}
          className="build-frame relative rounded-[1.75rem] border border-line bg-sand/70 p-1.5 text-left shadow-[0_50px_120px_-50px_rgba(7,24,49,0.45)]"
        >
          <div className="overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-white">
            <PreviewBar badge={exampleBadge}>
              {/* Adressefeltet blinker kort hver gang navnet endres (secondary action). */}
              <span
                key={name ? domainFor(name, lang) : "tom"}
                aria-hidden="true"
                className={`min-w-0 flex-1 truncate rounded-full bg-sand px-3 py-1 text-center text-xs text-ink-muted ${name ? "url-flash" : ""}`}
              >
                {domainFor(name, lang)}
              </span>
            </PreviewBar>
            {/* Pose til pose: hvert byggesteg gir forhåndsvisningen en egen positur (globals.css). */}
            <div className="build-stage" data-stage={building ? stage : undefined}>
              <ScaledPreview id={`${slug}-${run}`}>
                <DemoPreview d={demo} copy={copy} lang={lang} fictional={fictionalLabel} caret={typing} />
              </ScaledPreview>
            </div>
          </div>

          {/* Byggestatus, og til slutt veien videre, flytende nederst i rammen */}
          {stage >= 0 ? (
            <div className="absolute inset-x-3 bottom-3 sm:inset-x-6 sm:bottom-6">
              {!done ? (
                <ol className="flex flex-wrap justify-center gap-2 text-sm" aria-hidden="true">
                  {labels.steps.map((step, i) => (
                    <li
                      key={step}
                      data-on={i <= stage ? "" : undefined}
                      className={`build-chip rounded-full border px-3 py-1 shadow-sm transition-colors duration-150 ${
                        i <= stage ? "border-navy bg-navy text-cream" : "border-line bg-white text-ink-muted"
                      }`}
                    >
                      {step}
                    </li>
                  ))}
                </ol>
              ) : (
                <div
                  ref={doneRef}
                  className="build-done scroll-mb-20 flex flex-col items-center gap-4 rounded-[1.5rem] border border-line bg-white/95 p-5 text-center shadow-[0_24px_60px_-24px_rgba(7,24,49,0.45)] backdrop-blur sm:flex-row sm:justify-between sm:text-left"
                >
                  <p className="text-balance">
                    <span className="font-medium">{labels.doneTitle}</span>{" "}
                    <span className="text-ink-muted">{labels.doneText}</span>
                  </p>
                  <Link href={contactHref} className={`${btnArrow} shrink-0`}>
                    {labels.doneCta}
                    <ArrowCircle />
                  </Link>
                </div>
              )}
            </div>
          ) : null}
        </div>
        {stage < 0 ? <p className="mt-5 text-center text-sm text-ink-muted">{labels.hint}</p> : null}
      </div>
    </div>
  );
}
