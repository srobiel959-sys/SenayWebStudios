import { demoCopy } from "@/content/demo-copy";
import type { DemoView } from "@/content/demo-groups";
import type { Lang } from "@/lib/routes";
import { Backdrop } from "./fx/Backdrop";
import { FxMount } from "./fx/FxMount";
import type { DemoCtx } from "./kit";
import { About } from "./sections/About";
import { Catalogue } from "./sections/Catalogue";
import { Contact } from "./sections/Contact";
import { Footer, StickyBar } from "./sections/Footer";
import { Perks } from "./sections/Perks";
import { Process } from "./sections/Process";
import { Services } from "./sections/Services";
import { DemoFrame, tops } from "./templates";

// En hel eksempelnettside (/demo/<bransje>), bygget av malen og bransjeseksjonene. Bare på selve
// eksempelsiden: forhåndsvisningene bruker DemoPreview. Alt her er serverkomponenter, så siden
// sender ingen ekstra JavaScript utover bevegelsen (DemoMotion) og den lille starteren til
// effektene (FxMount), som henter selve effektene først når siden er lastet, og bare på PC.

export function DemoSite({
  d,
  lang,
  fictional,
  preload = false,
}: {
  /** Eksemplet, ferdig oversatt (demoView i content/demos.ts). */
  d: DemoView;
  lang: Lang;
  fictional: string;
  /** Last toppbildet med en gang: det er det største elementet på siden (LCP). */
  preload?: boolean;
}) {
  const base: DemoCtx = { d, c: demoCopy(lang), lang, live: true, preload, caret: false, fictional };
  const ctx: DemoCtx = { ...base, backdrop: <Backdrop ctx={base} /> };
  const Top = tops[d.template];
  return (
    <DemoFrame ctx={ctx}>
      <Top ctx={ctx} />
      <Perks ctx={ctx} />
      <Services ctx={ctx} />
      {d.group === "trades" || d.group === "services" ? <Process ctx={ctx} /> : null}
      {d.group === "retail" ? <Catalogue ctx={ctx} /> : null}
      <About ctx={ctx} />
      <Contact ctx={ctx} />
      <Footer ctx={ctx} />
      <StickyBar ctx={ctx} />
      <FxMount />
    </DemoFrame>
  );
}
