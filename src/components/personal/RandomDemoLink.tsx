"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

// «Vis meg et tilfeldig eksempel»: et lite overraskelsesmoment (variabel belønning) i
// eksempeldelen. Uten JavaScript går lenken til et fast eksempel.

export function RandomDemoLink({ hrefs, className, children }: { hrefs: string[]; className?: string; children: ReactNode }) {
  const router = useRouter();
  function pick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    router.push(hrefs[Math.floor(Math.random() * hrefs.length)]);
  }
  return (
    <Link href={hrefs[0]} onClick={pick} className={className}>
      {children}
    </Link>
  );
}
