"use client";

import { useSketch } from "./useSketch";

// «Du har allerede tatt første steg»: vises i avslutningen bare når besøkende faktisk har bygget
// en skisse på forsiden. Ekte fremdrift (endowed progress), aldri oppdiktet.

export function SketchProgress({ lead, steps }: { lead: string; steps: string[] }) {
  const sketch = useSketch();
  if (!sketch) return null;
  return (
    <div className="mx-auto mt-7 max-w-xl text-sm sm:mt-9">
      <p className="text-cream-muted">{lead}</p>
      <ol className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 ${
                i === 0 ? "border-silver bg-silver text-navy" : "border-white/25 text-cream-muted"
              }`}
            >
              {i === 0 ? (
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                  <path d="m2.5 6.2 2.2 2.2 4.8-4.9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <span className="tabular-nums" aria-hidden="true">{i + 1}</span>
              )}
              {step}
            </span>
            {i < steps.length - 1 ? <span className="h-px w-4 bg-white/25" aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
