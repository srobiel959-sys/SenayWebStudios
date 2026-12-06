// Felles for de levende bakgrunnene i fx/: lerretet, shaderne og løkka.
// Lastes bare med import() fra FxMount, på PC og uten «redusert bevegelse».
//
// Løkka står på pause når bakgrunnen er utenfor skjermen eller fanen er skjult (CLAUDE.md:
// løkker i eksempelsidene skal stå stille utenfor skjermen), og lerretet tones inn over det
// stille laget først når det første bildet er tegnet.

/** En effekt: tegner i `host` med fargene fra serveren og returnerer oppryddingen. */
export type Mount = (host: HTMLElement, colors: string[]) => () => void;

export type Program = { program: WebGLProgram; uniforms: Record<string, WebGLUniformLocation | null> };

/** Dekker hele flaten med én trekant (gl_VertexID, ingen buffer). */
export const FULLSCREEN_VERTEX = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export function link(gl: WebGL2RenderingContext, fragment: string, vertex = FULLSCREEN_VERTEX): Program | null {
  const vs = compile(gl, gl.VERTEX_SHADER, vertex);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.bindAttribLocation(program, 0, "aPosition");
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    if (!info) continue;
    const name = info.name.replace(/\[0\]$/, "");
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  return { program, uniforms };
}

/** "#RRGGBB" → [r, g, b] fra 0 til 1. Fargene kommer ferdig utregnet fra serveren (palette.ts). */
export function rgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
}

/** sRGB → OKLab (effektene blander fargene i OKLab, så overgangene blir jevne). */
export function oklab([r, g, b]: number[]): [number, number, number] {
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [lr, lg, lb] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export type View = { width: number; height: number; ratio: number };

type Scene = {
  /** Når lerretet har fått ny størrelse (i piksler på skjermen og i lerretet). */
  resize?: (view: View) => void;
  /** Ett bilde. `dt` i sekunder (maks 0,05). Returner true så lenge noe beveger seg. */
  frame: (dt: number) => boolean;
  /** Rydd opp i det effekten har laget selv (program, teksturer, lyttere). */
  dispose?: () => void;
};

/** Lager lerretet i `host` med en WebGL2-kontekst. Uten WebGL står det stille laget igjen alene. */
export function createCanvas(host: HTMLElement, options: WebGLContextAttributes = {}) {
  const canvas = document.createElement("canvas");
  canvas.className = "fx-canvas absolute inset-0 block h-full w-full";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, stencil: false, ...options });
  if (!gl) return null;
  host.appendChild(canvas);
  return { canvas, gl };
}

/**
 * Løkka: tegner så lenge `frame` sier at noe beveger seg, og bare når flaten er synlig og fanen er
 * framme. `wake()` starter den igjen (f.eks. når pekeren beveger seg). Oppløsningen er maks 1,5×:
 * mykt lys og korn trenger ikke mer, og det sparer batteri.
 */
export function run(host: HTMLElement, canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, scene: Scene, maxRatio = 1.5) {
  const view: View = { width: 1, height: 1, ratio: 1 };
  let raf = 0;
  let last = 0;
  let visible = true;
  let shown = false;

  const frame = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = last ? Math.min(0.05, Math.max(0.001, (now - last) / 1000)) : 1 / 60;
    last = now;
    const busy = scene.frame(dt);
    if (!shown) {
      // Første bilde er tegnet: tones inn over det stille laget (CSS, 500 ms).
      shown = true;
      host.setAttribute("data-fx-on", "");
    }
    if (busy) raf = requestAnimationFrame(frame);
    else last = 0;
  };

  const wake = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
  };

  const resize = () => {
    view.width = Math.max(1, host.clientWidth);
    view.height = Math.max(1, host.clientHeight);
    view.ratio = Math.min(window.devicePixelRatio || 1, maxRatio);
    canvas.width = Math.max(1, Math.round(view.width * view.ratio));
    canvas.height = Math.max(1, Math.round(view.height * view.ratio));
    scene.resize?.(view);
    wake();
  };

  const onVisibility = () => {
    last = 0;
    wake();
  };

  const resizer = new ResizeObserver(resize);
  resizer.observe(host);
  const io = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    if (visible) {
      last = 0;
      wake();
    }
  });
  io.observe(host);
  document.addEventListener("visibilitychange", onVisibility);
  resize();

  return {
    view,
    wake,
    stop() {
      cancelAnimationFrame(raf);
      resizer.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      scene.dispose?.();
      host.removeAttribute("data-fx-on");
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

/** Pekeren i forhold til flaten (0–1, y oppover), også når flaten ligger bak innholdet. */
export function trackPointer(host: HTMLElement, onMove: () => void) {
  const pointer = { x: 0.5, y: 0.5, inside: false };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const rect = host.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / Math.max(1, rect.width);
    pointer.y = 1 - (event.clientY - rect.top) / Math.max(1, rect.height);
    pointer.inside = pointer.x >= 0 && pointer.x <= 1 && pointer.y >= 0 && pointer.y <= 1;
    if (pointer.inside) onMove();
  };
  const leave = () => {
    pointer.inside = false;
  };
  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  return {
    pointer,
    stop() {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    },
  };
}
