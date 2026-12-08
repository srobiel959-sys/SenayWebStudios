import type { CSSProperties, ReactNode } from "react";
import type { Template } from "@/content/demo-groups";
import { DemoMotion } from "./DemoMotion";
import { demoFontVariables, displayClass } from "./fonts";
import { BentoTop } from "./heroes/Bento";
import { CinematicTop } from "./heroes/Cinematic";
import { EditorialTop } from "./heroes/Editorial";
import { MagazineTop } from "./heroes/Magazine";
import { PosterTop } from "./heroes/Poster";
import { themeVars, type DemoCtx } from "./kit";

// De fem malene (docs/design-retning.md). Hver mal har sin egen topp: meny og første skjerm.

export const tops: Record<Template, (props: { ctx: DemoCtx }) => ReactNode> = {
  editorial: EditorialTop,
  cinematic: CinematicTop,
  poster: PosterTop,
  bento: BentoTop,
  magazine: MagazineTop,
};

/** Rammen rundt et eksempel: fargene, visningsskriften og bevegelsen. @container gjør at malen
    tilpasser seg bredden den får, både i forhåndsvisningene og som hel side. */
export function DemoFrame({ ctx, children }: { ctx: DemoCtx; children: ReactNode }) {
  return (
    <DemoMotion className={`@container ${demoFontVariables} ${displayClass[ctx.d.display]}`} style={themeVars(ctx.d.theme) as CSSProperties}>
      <div className="bg-[var(--d-bg)] font-sans text-[var(--d-fg)]">{children}</div>
    </DemoMotion>
  );
}
