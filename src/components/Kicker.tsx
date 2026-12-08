import type { ReactNode } from "react";

/** Kort linje over en overskrift, med en sølvstrek foran (pynt, så sølv er greit også på hvitt).
    Teksten er navy-grå på hvit bunn og sølv på mørkeblå. */
export function Kicker({ children, light = false, className = "" }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-medium ${light ? "text-silver" : "text-ink-muted"} ${className}`}>
      <span className="h-px w-10 bg-silver" aria-hidden="true" />
      {children}
    </p>
  );
}
