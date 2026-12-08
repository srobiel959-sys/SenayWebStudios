import type { DemoCopy } from "@/content/demo-copy";
import type { DemoView } from "@/content/demo-groups";
import type { Lang } from "@/lib/routes";
import type { DemoCtx } from "./kit";
import { Perks } from "./sections/Perks";
import { DemoFrame, tops } from "./templates";

// Forhåndsvisningen av et eksempel: menyen, toppen og stripen under. Det er det som får plass i
// rammen (16:10 på PC), så resten av siden tegnes ikke. Brukes i byggeren, galleriet og på
// bransjesidene. Hele siden er DemoSite.

export function DemoPreview({
  d,
  copy,
  lang,
  fictional,
  caret = false,
}: {
  /** Eksemplet, ferdig oversatt (demoView i content/demos.ts). */
  d: DemoView;
  /** Den faste teksten på språket (demoCopy i content/demo-copy.ts). */
  copy: DemoCopy;
  lang: Lang;
  fictional: string;
  /** Skrivemarkør etter navnet (byggeren, mens kunden skriver). */
  caret?: boolean;
}) {
  const ctx: DemoCtx = { d, c: copy, lang, live: false, preload: false, caret, fictional };
  const Top = tops[d.template];
  return (
    <DemoFrame ctx={ctx}>
      <Top ctx={ctx} />
      <Perks ctx={ctx} />
    </DemoFrame>
  );
}
