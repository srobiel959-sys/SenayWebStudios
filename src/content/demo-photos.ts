import type { DemoPhotos } from "./demo-groups";
import { generatedDemoPhotos } from "./demo-photos.generated";

// Bildene til eksempelsidene. Legg filene i public/demo/ – kartet lages automatisk
// av scripts/demo-photos.mjs før bygg. Uten bilder bruker malene en flate i eksempelets farge.
//   <slug>-hero.jpg    16:9  toppbildet
//   <slug>-om.jpg      4:5   ved «Om oss»
//   <slug>-detalj.jpg  1:1   ved tjenester og priser

export type { DemoPhotos };

export const demoPhotos: Partial<Record<string, DemoPhotos>> = generatedDemoPhotos;
