import type { Lang } from "@/lib/routes";
import { da } from "./da";
import { en } from "./en";
import { fi } from "./fi";
import { no, type Content } from "./no";
import { sv } from "./sv";

export type { Content };
export { money, site } from "./shared";

const content: Record<Lang, Content> = { no, en, sv, da, fi };

export function getContent(lang: Lang): Content {
  return content[lang];
}
