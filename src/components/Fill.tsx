import type { ReactNode } from "react";

// Tomrom i teksten som bare Senay kan fylle ut: «[fyll inn: hvor du bor]».
// De skal synes godt mens siden er et utkast, så de ikke blir glemt, og scripts/check-blanks.mjs
// stopper produksjonsbygget så lenge det finnes ett. Teksten kommer fra content/, aldri fra besøkende.

const blank = /(\[fyll inn:[^\]]*\])/;

/** Tekst der hvert «[fyll inn: …]» vises som et stiplet merke. */
export function FillText({ text }: { text: string }) {
  if (!blank.test(text)) return text;
  return text.split(blank).map((part, i) => (i % 2 === 1 ? <Fill key={i}>{part.slice(1, -1)}</Fill> : part));
}

export function Fill({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-md border border-dashed border-navy/50 bg-sand px-1.5 py-0.5 text-[0.9em] text-navy box-decoration-clone">
      {children}
    </mark>
  );
}
