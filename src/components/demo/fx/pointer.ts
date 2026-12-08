// Tilpasset fra React Bits (reactbits.dev), © 2026 David Haz, MIT + Commons Clause, se LICENSE-react-bits.md.
// Pekereffektene i eksempelsidene: et mykt lys som følger pekeren over kort og ruter (SpotlightCard),
// og hovedknappen som trekkes litt mot pekeren (Magnet). Glansen over bildene (GlareHover) er ren CSS
// i demo.css. Lastes bare på PC med mus, uten «redusert bevegelse» (FxMount).
//
// Endret fra originalene: vanlige funksjoner i stedet for React-komponenter, CSS-variabler i stedet for
// state (ingenting tegnes på nytt i React), og magneten glir rett mot målet (eksponentiell tilnærming)
// i stedet for en fjær som går forbi og tilbake: aldri sprett. Den trekker høyst 6 px.

/** Hvor langt magneten trekker (px), hvor langt utenfor knappen den merker pekeren, og hvor raskt den glir. */
const PULL = 6;
const REACH = 72;
const STRENGTH = 0.14;
const GLIDE = 0.12; // s til ~63 % av veien; ferdig på godt under 300 ms

type Magnet = { el: HTMLElement; x: number; y: number; tx: number; ty: number };

export function mount(): () => void {
  const root = document.documentElement;
  root.setAttribute("data-fx-pointer", "");

  const magnets: Magnet[] = [...document.querySelectorAll<HTMLElement>('[data-fx="magnet"]')].map((el) => ({ el, x: 0, y: 0, tx: 0, ty: 0 }));

  // ------------------------------------------------------------------ Spotlight og mål for magneten
  let pending = 0;
  let last: PointerEvent | null = null;
  const apply = () => {
    pending = 0;
    const e = last;
    if (!e) return;
    const card = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-fx="spotlight"]') : null;
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--fx-x", `${e.clientX - r.left}px`);
      card.style.setProperty("--fx-y", `${e.clientY - r.top}px`);
    }
    for (const m of magnets) {
      // Midten der knappen står uten forskyvning.
      const r = m.el.getBoundingClientRect();
      const dx = e.clientX - (r.left - m.x + r.width / 2);
      const dy = e.clientY - (r.top - m.y + r.height / 2);
      const near = Math.abs(dx) < r.width / 2 + REACH && Math.abs(dy) < r.height / 2 + REACH;
      m.tx = near ? clamp(dx * STRENGTH) : 0;
      m.ty = near ? clamp(dy * STRENGTH) : 0;
    }
    wake();
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    last = e;
    if (!pending) pending = requestAnimationFrame(apply);
  };
  const onLeave = () => {
    for (const m of magnets) m.tx = m.ty = 0;
    wake();
  };

  // ------------------------------------------------------------------ Magneten: glir og stopper
  let loop = 0;
  let then = 0;
  const step = (now: number) => {
    const dt = Math.min(0.05, (now - then) / 1000 || 0.016);
    then = now;
    const k = 1 - Math.exp(-dt / GLIDE);
    let moving = false;
    for (const m of magnets) {
      m.x += (m.tx - m.x) * k;
      m.y += (m.ty - m.y) * k;
      if (Math.abs(m.tx - m.x) < 0.05 && Math.abs(m.ty - m.y) < 0.05) {
        m.x = m.tx;
        m.y = m.ty;
      } else moving = true;
      m.el.style.transform = m.x || m.y ? `translate3d(${m.x.toFixed(2)}px, ${m.y.toFixed(2)}px, 0)` : "";
    }
    loop = moving ? requestAnimationFrame(step) : 0;
  };
  function wake() {
    if (loop || !magnets.some((m) => m.x !== m.tx || m.y !== m.ty)) return;
    then = performance.now();
    loop = requestAnimationFrame(step);
  }

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("blur", onLeave);

  return () => {
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("blur", onLeave);
    cancelAnimationFrame(pending);
    cancelAnimationFrame(loop);
    for (const m of magnets) m.el.style.transform = "";
    root.removeAttribute("data-fx-pointer");
  };
}

const clamp = (v: number) => Math.max(-PULL, Math.min(PULL, v));
