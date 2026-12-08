"use client";

import { useSketch } from "./useSketch";

// Viser `template` med bedriftsnavnet («Hva nettsiden til Bjørns Rør koster») når besøkende har
// skrevet navnet i byggeren øverst på forsiden. Ellers, og alltid på serveren, `fallback`.
// Navnet vises som ren tekst (React escaper), aldri som HTML.

export function PersonalText({ template, fallback }: { template: string; fallback: string }) {
  const sketch = useSketch();
  const name = sketch?.name.trim();
  return <>{name ? template.replace("{navn}", name) : fallback}</>;
}
