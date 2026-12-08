"use client";

import Link from "next/link";
import { useState } from "react";
import type { Content } from "@/content";
import { brand } from "@/content/brand";
import type { DemoCopy } from "@/content/demo-copy";
import { demoGroups, type DemoGroup, type DemoView } from "@/content/demo-groups";
import { demoHref, type Lang } from "@/lib/routes";
import { kicker, press, pressFlat } from "@/lib/ui";
import { ArrowIcon } from "../Icons";
import { DemoPreview } from "./DemoPreview";
import { PreviewBar } from "./PreviewBar";
import { ScaledPreview } from "./ScaledPreview";

type Labels = Content["demos"];

/** «Carpenter / joiner» → «carpenter-joiner»: adressen som vises i rammen på engelsk. */
function addressSlug(label: string) {
  return label
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function DemoGallery({
  lang,
  items,
  copy,
  labels,
}: {
  lang: Lang;
  /** Alle eksemplene, ferdig oversatt på serveren (demoViews). Galleriet laster aldri demos.ts selv. */
  items: DemoView[];
  /** Den faste teksten i eksemplene på språket (demoCopy). */
  copy: DemoCopy;
  labels: Labels;
}) {
  const [group, setGroup] = useState<DemoGroup | "all">("all");
  const [slug, setSlug] = useState(items[0].slug);
  const visible = group === "all" ? items : items.filter((d) => d.group === group);
  const current = items.find((d) => d.slug === slug) ?? items[0];

  const chooseGroup = (g: DemoGroup | "all") => {
    setGroup(g);
    const first = g === "all" ? items[0] : items.find((d) => d.group === g);
    if (first && g !== "all" && current.group !== g) setSlug(first.slug);
  };

  const tab = (active: boolean) =>
    `min-h-11 shrink-0 rounded-full px-4 py-2 text-sm ${pressFlat} ${
      active ? "bg-navy text-cream" : "border border-line text-ink-muted hover:border-navy/30 hover:text-navy"
    }`;

  return (
    <div>
      {/* Kategorier */}
      <div role="group" aria-label={labels.choose} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        <button type="button" aria-pressed={group === "all"} onClick={() => chooseGroup("all")} className={tab(group === "all")}>
          {labels.all} · {items.length}
        </button>
        {demoGroups.map((g) => (
          <button key={g.key} type="button" aria-pressed={group === g.key} onClick={() => chooseGroup(g.key)} className={tab(group === g.key)}>
            {g[lang]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Bransjer */}
        <div className="min-w-0 lg:col-span-3">
          <p className={kicker}>{labels.choose}</p>
          <ul className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:max-h-[34rem] lg:flex-col lg:gap-0 lg:overflow-y-auto lg:px-0 lg:pb-0">
            {visible.map((d) => {
              const active = d.slug === current.slug;
              return (
                <li key={d.slug} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSlug(d.slug)}
                    className={`min-h-11 w-full rounded-full px-4 py-2 text-left text-sm lg:rounded-lg lg:py-2.5 ${pressFlat} ${
                      active ? "bg-navy text-cream" : "text-ink-muted hover:bg-navy/5 hover:text-navy"
                    }`}
                  >
                    {d.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Forhåndsvisning */}
        <div className="min-w-0 lg:col-span-9">
          <div className="rounded-[1.75rem] border border-line bg-sand/70 p-1.5 shadow-[0_40px_100px_-50px_rgba(7,24,49,0.4)]">
            <div className="overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-white">
              <PreviewBar badge={labels.badge}>
                <span className="min-w-0 flex-1 truncate rounded-full bg-sand px-3 py-1 text-center text-xs text-ink-muted">
                  demo.{brand.domain}/{lang === "no" ? current.slug : addressSlug(current.label)}
                </span>
              </PreviewBar>
              <ScaledPreview id={current.slug}>
                <DemoPreview d={current} copy={copy} lang={lang} fictional={labels.fictional} />
              </ScaledPreview>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ink-muted" aria-live="polite">
              {labels.showing} <span className="font-medium text-navy">{current.label}</span> · {current.name} ·{" "}
              <span className="text-sm">{labels.fictional}</span>
            </p>
            <Link
              href={demoHref(lang, current.slug)}
              className={`group inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-navy/20 px-5 py-2.5 font-medium hover:border-navy/40 hover:bg-navy/5 sm:self-auto ${press}`}
            >
              {labels.open}
              <ArrowIcon className="h-4 w-4 transition-transform duration-200 ease-calm group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
