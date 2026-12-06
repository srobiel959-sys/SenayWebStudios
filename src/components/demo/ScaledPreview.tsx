"use client";

import { useEffect, useRef, useState } from "react";

/** Skalerer en full nettside ned så den passer i rammen. */
export function ScaledPreview({
  children,
  id,
  className,
}: {
  children: React.ReactNode;
  id: string;
  /** Overstyrer høyden på rammen. */
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ base: number; scale: number } | null>(null);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      // PC-utgaven så snart rammen er bred nok til at teksten er lesbar (halv størrelse ved 640 px).
      // Galleriet er rundt 630 px bredt på PC, og skulle ikke vise mobilutgaven forstørret.
      const base = w < 480 ? 390 : 1280;
      setSize({ base, scale: w / base });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const mobile = size ? size.base === 390 : false;
  return (
    <div
      ref={outer}
      className={`relative overflow-hidden ${className ?? (mobile ? "h-[28rem]" : "aspect-[16/10]")}`}
      // Forhåndsvisningen er dekor: skjult for skjermlesere og ikke fokuserbar.
      aria-hidden="true"
      inert
    >
      {size ? (
        <div
          key={id}
          className="dm-swap origin-top-left"
          style={{ width: size.base, transform: `scale(${size.scale})` }}
        >
          {children}
        </div>
      ) : null}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/10 to-transparent" />
    </div>
  );
}
