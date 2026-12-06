import type { DemoCtx } from "../kit";
import { backdropOf, fxColors, stillBackground } from "./palette";

// Den levende bakgrunnen i toppen av et eksempel. Serveren tegner et stille lag i fargene til
// eksemplet; på PC (FxMount) legges WebGL-effekten oppå og tones inn. Bare på selve eksempelsiden
// (ctx.live): forhåndsvisningene på Frontdor-sidene er som før.
//
// DemoSite lager den og sender den til toppen som ctx.backdrop; toppen legger {ctx.backdrop} først
// i en seksjon med `relative isolate overflow-hidden`. Laget ligger bak innholdet (-z-10), tar
// ingen klikk og er skjult for skjermlesere.

export function Backdrop({ ctx, className = "" }: { ctx: DemoCtx; className?: string }) {
  if (!ctx.live) return null;
  const kind = backdropOf(ctx.d);
  if (kind === "none") return null;
  const colors = fxColors(kind, ctx.d.theme);
  return (
    <div
      aria-hidden="true"
      data-fx-backdrop={kind}
      data-fx-colors={colors.join(",")}
      className={`fx-backdrop pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      <div className="fx-still absolute inset-0" style={{ background: stillBackground(kind, colors) }} />
    </div>
  );
}
