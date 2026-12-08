"use client";

import { useEffect } from "react";
import type { Backdrop } from "@/content/demo-groups";
import { LARGE_SCREEN, REDUCED_MOTION } from "@/lib/motion/presets";
import type { Mount } from "./gl";

// Starter effektene på selve eksempelsiden (bare DemoSite har denne). Ingenting lastes ved
// oppstart: på PC med mus, uten «redusert bevegelse», venter den til siden er ferdig lastet og
// nettleseren har ledig tid, og henter så bare effekten siden bruker (import()), og pekereffektene
// (pointer.ts) hvis siden har elementer med data-fx.
// På mobil, nettbrett og med redusert bevegelse står det stille laget fra serveren, og kortene og
// knappene er som før.

const loaders: Record<Backdrop, () => Promise<{ mount: Mount }>> = {
  grainient: () => import("./grainient"),
  aurora: () => import("./aurora"),
  silk: () => import("./silk"),
  lightRays: () => import("./lightRays"),
  dotGrid: () => import("./dotGrid"),
};

const FINE_POINTER = "(pointer: fine)";

export function FxMount() {
  useEffect(() => {
    const reduce = window.matchMedia(REDUCED_MOTION);
    if (reduce.matches || !window.matchMedia(LARGE_SCREEN).matches || !window.matchMedia(FINE_POINTER).matches) return;

    let cancelled = false;
    let idle = 0;
    const stops: (() => void)[] = [];
    const stopAll = () => {
      cancelled = true;
      stops.splice(0).forEach((stop) => stop());
    };

    const start = () => {
      if (cancelled) return;
      for (const host of document.querySelectorAll<HTMLElement>("[data-fx-backdrop]")) {
        const load = loaders[host.dataset.fxBackdrop as Backdrop];
        const colors = (host.dataset.fxColors ?? "").split(",").filter(Boolean);
        if (!load || colors.length < 2) continue;
        load()
          .then(({ mount }) => {
            if (!cancelled) stops.push(mount(host, colors));
          })
          .catch(() => {}); // uten effekten står det stille laget igjen
      }
      if (document.querySelector("[data-fx]")) {
        import("./pointer")
          .then(({ mount }) => {
            if (!cancelled) stops.push(mount());
          })
          .catch(() => {});
      }
    };
    const schedule = () => {
      idle = typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(start, { timeout: 2000 }) : window.setTimeout(start, 300);
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    // Slår noen på «redusert bevegelse» mens siden er åpen, stopper alt med en gang.
    reduce.addEventListener("change", stopAll);

    return () => {
      window.removeEventListener("load", schedule);
      reduce.removeEventListener("change", stopAll);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      stopAll();
    };
  }, []);

  return null;
}
