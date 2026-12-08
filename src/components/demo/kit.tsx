import Image from "next/image";
import type { ReactNode } from "react";
import type { DemoCopy, PerkIcon } from "@/content/demo-copy";
import type { DemoTheme, DemoView, Display } from "@/content/demo-groups";
import type { Lang } from "@/lib/routes";

// Byggeklossene som alle malene deler (src/components/demo/heroes og sections). Ingen tilstand og
// ingen «use client»: de virker både i forhåndsvisningene (byggeren og galleriet) og på hele siden.

/** Alt en mal trenger for å tegne et eksempel. */
export type DemoCtx = {
  d: DemoView;
  c: DemoCopy;
  lang: Lang;
  /** Hele siden (ekte lenker og id-er). I forhåndsvisningene er alt bare til å se på. */
  live: boolean;
  /** Last toppbildet med en gang (bare når eksempelet er selve siden: LCP). */
  preload: boolean;
  /** Skrivemarkør etter navnet (byggeren, mens kunden skriver). */
  caret: boolean;
  fictional: string;
  /** Den levende bakgrunnen i toppen (fx/Backdrop). Bare DemoSite setter den, så koden til
      bakgrunnene aldri havner i byggeren på forsiden, som tegner de samme toppene. */
  backdrop?: ReactNode;
};

// ---------------------------------------------------------------------------- Farger og kontrast

function channels(color: string) {
  const hex = color.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

/** Lysstyrken til en farge, fra 0 (svart) til 255 (hvit). */
export function brightness(color: string) {
  const [r, g, b] = channels(color);
  return r * 0.299 + g * 0.587 + b * 0.114;
}

function luminance(color: string) {
  const [r, g, b] = channels(color).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Kontrasten mellom to farger etter WCAG (1–21). */
export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** Kontrastvakten: den første fargen som er lesbar (≥ 4,5:1) på bunnen, ellers den med best kontrast. */
export function readable(bg: string, candidates: string[]) {
  return candidates.find((c) => contrast(bg, c) >= 4.5) ?? [...candidates].sort((a, b) => contrast(bg, b) - contrast(bg, a))[0];
}

/** Fargen som gjennomsiktig lag. */
export function alpha(color: string, opacity: number) {
  const [r, g, b] = channels(color);
  return `rgb(${r} ${g} ${b} / ${opacity})`;
}

/** CSS-variablene til et eksempel. Tekstfargene på flatene går gjennom kontrastvakten. */
export function themeVars(theme: DemoTheme) {
  const darkIsFg = brightness(theme.fg) < brightness(theme.bg);
  const dark = darkIsFg ? theme.fg : theme.bg;
  const light = darkIsFg ? theme.bg : theme.fg;
  return {
    "--d-bg": theme.bg,
    "--d-fg": theme.fg,
    "--d-muted": readable(theme.bg, [theme.muted, theme.fg]),
    "--d-primary": theme.primary,
    "--d-on": readable(theme.primary, [theme.onPrimary, light, dark, "#FFFFFF", "#000000"]),
    "--d-soft": theme.soft,
    "--d-soft-muted": readable(theme.soft, [theme.muted, theme.fg]),
    "--d-accent": theme.accent,
    // Farget tekst (små merkelapper): primærfargen hvis den er lesbar på bunnen, ellers vanlig tekst.
    "--d-ink": readable(theme.bg, [theme.primary, theme.fg]),
    "--d-dark": dark,
    "--d-light": light,
    "--d-shade-90": alpha(dark, 0.92),
    "--d-shade-75": alpha(dark, 0.75),
    "--d-shade-60": alpha(dark, 0.6),
    "--d-shade-0": alpha(dark, 0),
  } as Record<string, string>;
}

// ---------------------------------------------------------------------------- Tekst

/** Bredden per bokstav (i em) i hver visningsskrift, målt på de 30 navnene i nettleseren (06.12.2026):
    midt mellom snittet og det bredeste navnet, så navnene fyller bredden uten å gå utenfor.
    `upper` er med store bokstaver (plakaten), `normal` som skrevet (bunnen og mastheaden). */
export const letterWidth: Record<Display, { upper: number; normal: number }> = {
  bodoni: { upper: 0.67, normal: 0.53 },
  instrument: { upper: 0.45, normal: 0.37 },
  fraunces: { upper: 0.64, normal: 0.48 },
  grotesk: { upper: 0.57, normal: 0.51 },
  bricolage: { upper: 0.44, normal: 0.39 },
  manrope: { upper: 0.6, normal: 0.5 },
};

/** Størrelsen som får et navn til å fylle bredden (i cqi, altså prosent av eksempelets bredde).
    Tåler alt kunden skriver i byggeren (opptil 40 tegn): lange navn deles på to–tre linjer. */
export function fitSize(text: string, { max = 20, min = 4, width = 92, em = 0.6, oneLine = false } = {}) {
  const words = text.trim().split(/\s+/);
  const longest = Math.max(1, ...words.map((w) => w.length));
  const n = Math.max(1, text.trim().length);
  const lines = oneLine || n <= 12 ? 1 : n <= 26 ? 2 : 3;
  const perLine = Math.max(longest, Math.ceil(n / lines) + (lines > 1 ? 1 : 0));
  const size = Math.min(max, Math.max(min, width / (perLine * em)));
  return `${size.toFixed(2)}cqi`;
}

/** Overskrift med det siste ordet i kursiv («Negler som varer *lenge*.»). Korte siste ord tar med ett til. */
export function accentTitle(title: string) {
  const match = title.match(/^(.*?)(\s+)(\S+?)([.!?…]*)$/);
  if (!match) return title;
  const punct = match[4];
  let [, head, space, last] = match;
  if (last.length <= 3) {
    const more = head.match(/^(.*?)(\s+)(\S+)$/);
    if (more) {
      last = `${more[3]}${space}${last}`;
      head = more[1];
      space = more[2];
    }
  }
  return (
    <>
      {head}
      {space}
      <em>{last}</em>
      {punct}
    </>
  );
}

/** «Tir–fre 09–18» → «tir–fre 09–18» inne i en setning. På engelsk beholder ukedagene stor bokstav. */
function lowerFirst(line: string, lang: Lang) {
  if (lang === "en") return line.replace(/^(By|Every)\b/, (word) => word.toLowerCase());
  return line.charAt(0).toLowerCase() + line.slice(1);
}

/** Deler «Tir–fre 09–18» / «Tue–Fri 9 am–6 pm» i dag og tid, så de kan stå i hver sin kolonne. */
function splitHours(line: string): [string, string] {
  const match = line.match(
    /^(.*?)\s+((?:\d|stengt|etter avtale|closed|by appointment|stängt|enligt överenskommelse|lukket|efter aftale|suljettu|sopimuksen mukaan).*)$/i,
  );
  return match ? [match[1], match[2]] : [line, ""];
}

// ---------------------------------------------------------------------------- Små komponenter

/** Ekte lenke på hele siden. I forhåndsvisningene er rammen inert og id-ene finnes ikke, så der blir det en span. */
export function DemoLink({
  ctx,
  to,
  className,
  label,
  fx,
  children,
}: {
  ctx: DemoCtx;
  to: string;
  className?: string;
  /** Navnet skjermlesere hører, når lenken ikke har synlig tekst (f.eks. det runde merket). */
  label?: string;
  /** Pekereffekt (fx/pointer.ts), bare på selve eksempelsiden. */
  fx?: "magnet" | "spotlight";
  children: ReactNode;
}) {
  return ctx.live ? (
    <a href={to} className={className} aria-label={label} data-fx={fx}>
      {children}
    </a>
  ) : (
    <span className={className}>{children}</span>
  );
}

/** Id-er bare på hele siden (forhåndsvisningene kan stå flere på samme side). */
export const anchor = (ctx: DemoCtx, id: string) => (ctx.live ? { id } : {});

/** Bilde med fokuspunkt. Uten bilde: ingenting (rammen rundt har en flate i eksempelets farge). */
export function Photo({
  src,
  sizes,
  focus,
  preload = false,
  glare = false,
  className = "",
}: {
  src?: string;
  sizes: string;
  focus?: string;
  preload?: boolean;
  /** Glans som stryker over bildet én gang ved hover (demo.css, bare PC med mus). Sett ctx.live. */
  glare?: boolean;
  className?: string;
}) {
  if (!src) return null;
  return (
    <>
      <Image
        src={src}
        alt=""
        fill
        preload={preload}
        sizes={sizes}
        className={`object-cover ${className}`}
        style={focus ? { objectPosition: focus } : undefined}
      />
      {glare ? <span className="fx-glare" aria-hidden="true" /> : null}
    </>
  );
}

/** Åpningstidene som en liten tabell: dag til venstre, tid til høyre. */
export function HoursList({ hours, className = "", muted = "text-[var(--d-muted)]" }: { hours: string[]; className?: string; muted?: string }) {
  return (
    <ul className={`divide-y divide-current/10 text-sm ${className}`}>
      {hours.map((line) => {
        const [day, time] = splitHours(line);
        return (
          <li key={line} className="flex justify-between gap-6 py-2.5">
            <span className={muted}>{day}</span>
            <span className="text-right font-medium">{time}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** «Åpent tir–fre 09–18»: rask info for lokale kunder. */
export function OpenLine({ ctx, className = "" }: { ctx: DemoCtx; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-sm ${className}`}>
      <span className="dm-pulse h-2 w-2 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
      <span>
        {ctx.c.open} {lowerFirst(ctx.d.hours[0] ?? "", ctx.lang)}
      </span>
    </p>
  );
}

/** Navnet i menyen, med skrivemarkøren fra byggeren. */
export function Brand({ ctx, className = "", caret = true }: { ctx: DemoCtx; className?: string; caret?: boolean }) {
  return (
    <span className={`min-w-0 [overflow-wrap:anywhere] ${className}`}>
      {ctx.d.name}
      {caret && ctx.caret ? <span className="build-caret" aria-hidden="true" /> : null}
    </span>
  );
}

/** Menypunktene, som ankerlenker på hele siden. */
export function NavLinks({ ctx, className = "" }: { ctx: DemoCtx; className?: string }) {
  const { nav } = ctx.c;
  const items: [string, string][] = [
    ["#tjenester", ctx.d.group === "food" ? ctx.c.menuTitle : nav.services],
    ["#om-oss", nav.about],
    ["#kontakt", nav.contact],
  ];
  return (
    <nav aria-label={ctx.live ? ctx.d.name : undefined} className={`hidden items-center gap-8 text-sm @3xl:flex ${className}`}>
      {items.map(([to, label]) => (
        <DemoLink key={to} ctx={ctx} to={to} className="d-underline">
          {label}
        </DemoLink>
      ))}
    </nav>
  );
}

/** Knapp: hover løfter, trykk krymper til 97 %, 200 ms (d-press i demo.css). Uten bevegelse ved redusert bevegelse. */
export const btn = "d-press inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium";

/** De to knappene i toppen: hovedhandlingen og «Se våre tjenester». */
export function HeroButtons({ ctx, main, second, className = "" }: { ctx: DemoCtx; main: string; second: string; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <DemoLink ctx={ctx} to="#kontakt" className={`${btn} ${main}`} fx="magnet">
        {ctx.d.cta}
        <Icon name="arrow" className="h-4 w-4" />
      </DemoLink>
      <DemoLink ctx={ctx} to="#tjenester" className={`${btn} ${second}`}>
        {ctx.d.group === "food" ? ctx.c.seeMenu : ctx.c.seeServices}
      </DemoLink>
    </div>
  );
}

// ---------------------------------------------------------------------------- Ikoner

const icons: Record<PerkIcon | "arrow" | "arrowUp" | "phone" | "star", string> = {
  calendar: "M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4",
  sparkle: "M12 3v5M12 16v5M3 12h5M16 12h5M12 8l1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5z",
  pin: "M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  clock: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 7.5V12l3 2",
  shield: "M12 3.5l7 2.8v5.2c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9V6.3zM8.8 12l2.2 2.2 4.2-4.4",
  leaf: "M5 19c0-8 5-13.5 14-14 0 9-5.5 14-13 14M5 19l7-7",
  bag: "M5.5 8.5h13l-1 11h-11zM9 8.5V7a3 3 0 0 1 6 0v1.5",
  clipboard: "M8.5 5.5h-2v15h11v-15h-2M8.5 4h7v3h-7zM9.5 12h5M9.5 15.5h5",
  tag: "M3.5 12.5V4.5h8l9 9-8 8zM8 9a1 1 0 1 0 0-.01",
  chat: "M4.5 5.5h15v10h-9l-4 3.5v-3.5h-2z",
  user: "M12 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5",
  gift: "M4.5 9.5h15v3h-15zM6 12.5h12v8H6zM12 9.5v11M12 9.5C10 6 7 5.5 7 7.5s5 2 5 2 5 0 5-2-3-1.5-5 2",
  arrow: "M4.5 12h15M13.5 6l6 6-6 6",
  arrowUp: "M7 17L17 7M8.5 7H17v8.5",
  phone: "M6.5 3.5h3l1.5 4-2 1.2a11 11 0 0 0 6.3 6.3l1.2-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z",
  star: "M12 4l2.2 5.2 5.3.4-4 3.5 1.2 5.4L12 15.6 7.3 18.5l1.2-5.4-4-3.5 5.3-.4z",
};

export function Icon({ name, className = "h-5 w-5", draw = false }: { name: keyof typeof icons; className?: string; draw?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${draw ? "dm-draw " : ""}shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} pathLength={draw ? 1 : undefined} />
    </svg>
  );
}
