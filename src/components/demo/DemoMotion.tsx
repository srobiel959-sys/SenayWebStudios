"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { reveal, revealWithCss } from "@/lib/motion/engine";
import "./demo-motion.css";

// Bevegelse i eksempelsidene, på samme motor og med samme verdier som Frontdor-siden
// (src/lib/motion). Merk elementer i DemoSite med:
//   data-motion="rise"     tones inn og glir opp
//   data-motion="stagger"  barna kommer inn etter hverandre
//   data-motion="image"    bildet avsløres nedenfra (CSS i demo-motion.css)
// Innhold som allerede er synlig ved lasting, skjules aldri, og ved «redusert bevegelse»
// står alt stille. Løkkene (den pulserende «åpent»-prikken, lysstripen og illustrasjonene) står
// på pause når de er utenfor skjermen eller klippet bort i en forhåndsvisning.

export function DemoMotion({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
    const stops = [
      reveal(all('[data-motion="rise"]')),
      ...all('[data-motion="stagger"]').map((list) => reveal(list.children)),
      revealWithCss(all('[data-motion="image"]')),
    ];
    const loops = all(".dm-pulse, .dm-sheen, .demo-scene");
    const io =
      loops.length && "IntersectionObserver" in window
        ? new IntersectionObserver((entries) => {
            for (const entry of entries) entry.target.toggleAttribute("data-paused", !entry.isIntersecting);
          })
        : null;
    loops.forEach((el) => io?.observe(el));
    return () => {
      stops.forEach((stop) => stop());
      io?.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`demo-motion ${className ?? ""}`} style={style}>
      {children}
    </div>
  );
}
