// Tilpasset fra React Bits (reactbits.dev), © 2026 David Haz, MIT + Commons Clause, se LICENSE-react-bits.md.
// Merknaden står også øverst i shaderen (FRAGMENT): den er en tekststreng, så den følger med i bygget til nettleseren.
// Aurora: et lavt, rolig nordlys nederst i toppen. Redaksjonell mal, på lys bunn.
//
// Endret fra originalen: vanlig funksjon (lastes med import()), fargene kommer fra temaet og er
// sjekket mot teksten (palette.ts), så lysheten kappes ikke i shaderen; alltid «lys modus» (fargen
// legges oppå bunnen med gjennomsiktighet), ingen intro (lerretet tones inn i CSS). Pekeren løfter
// lyset litt der den er, og det synker rolig tilbake.

import { createCanvas, link, oklab, rgb, run, trackPointer, type Mount } from "./gl";

const MAX_STOPS = 5;
const MAX_LAYERS = 3;

// Innstillingene til den redaksjonelle malen: lavt (32 % av høyden), to lag, rolig fart.
const S = { amplitude: 1, blend: 0.55, height: 0.34, scale: 1, glow: 0.6, layers: 2, opacity: 0.85, speed: 0.8 };

const FRAGMENT = `#version 300 es
// React Bits (https://reactbits.dev): Aurora, adapted. Copyright (c) 2026 David Haz. MIT + Commons Clause License: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
precision highp float;
precision highp int;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uStops[${MAX_STOPS}];
uniform int uStopCount;
uniform float uAmplitude;
uniform float uBlend;
uniform float uHeight;
uniform float uScale;
uniform float uGlow;
uniform int uLayers;
uniform vec3 uPointer;
uniform float uOpacity;
out vec4 outColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float smootherstep(float edge0, float edge1, float x) {
  float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 toSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * float(uStopCount - 1);
  int i = int(min(floor(x), float(uStopCount - 2)));
  float f = x - float(i);
  f = f * f * (3.0 - 2.0 * f);
  vec3 lch = mix(uStops[i], uStops[i + 1], f);
  return toSrgb(oklabToLinear(vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z))));
}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  // Lyset stiger nedenfra (originalens direction="bottom").
  float y = frag.y / uResolution.y;
  float u = frag.x / uResolution.x;
  float X = (frag.x - uResolution.x * 0.5) / uResolution.y;
  float t = uTime;
  float reach = uPointer.z * exp(-pow((X - uPointer.x) / 0.38, 2.0));

  vec3 glow = vec3(0.0);
  float cover = 0.0;
  for (int k = 0; k < ${MAX_LAYERS}; k++) {
    if (k >= uLayers) break;
    float layer = float(k);
    float seed = layer * 13.7;
    float pace = t * (1.0 - layer * 0.18);
    float warp = snoise(vec2(X * 0.45 * uScale + pace * 0.02 + seed, pace * 0.05 + seed));
    float wave = snoise(vec2(X * 0.75 * uScale + warp * 0.35 - pace * 0.03 + seed, pace * 0.07 - seed)) * 0.72
      + snoise(vec2(X * 1.6 * uScale + warp * 0.5 + pace * 0.04 - seed, pace * 0.1 + seed * 0.5)) * 0.28;
    float hem = uHeight + layer * 0.07 + wave * 0.15 * uAmplitude;
    hem += reach * 0.08 * (layer < 0.5 ? 1.0 : 0.4);

    float soft = (0.04 + uBlend * 0.16) * (1.0 + layer * 0.9);
    float rise = hem - y;
    float low = -soft - uGlow * 0.14;
    float high = 0.26 + soft * 0.6;
    float body = pow(smootherstep(low, high, rise), 1.5 + uGlow * 0.6);
    float lobes = 0.86 + 0.14 * snoise(vec2(X * 0.9 * uScale - pace * 0.025 + seed, y * 0.3 + pace * 0.04));
    float alpha = body * lobes * (layer < 0.5 ? 1.0 : 0.32 / layer);
    alpha = clamp(alpha * (1.0 + reach * 0.25 * smootherstep(0.9, 0.0, abs(y - hem))), 0.0, 1.0);

    vec3 tint = ramp(u + 0.05 * sin(pace * 0.08 + layer * 2.3) + layer * 0.1 + max(rise, 0.0) * 0.05);
    glow = 1.0 - (1.0 - glow) * (1.0 - tint * alpha);
    cover = 1.0 - (1.0 - cover) * (1.0 - alpha);
  }

  float dither = (hash(frag) - 0.5) / 255.0;
  vec3 tint = cover > 0.0001 ? clamp(glow / cover, 0.0, 1.0) : vec3(0.0);
  cover *= smootherstep(0.0, 0.25, cover);
  float alpha = cover * uOpacity;
  outColor = vec4(tint * alpha + dither, clamp(alpha + dither, 0.0, 1.0));
}`;

/** OKLab → OKLCh, med kulørene «pakket ut» så overgangen går korteste vei rundt fargesirkelen. */
function stops(colors: string[]) {
  let previous: number | null = null;
  return colors.slice(0, MAX_STOPS).map((hex) => {
    const [L, a, b] = oklab(rgb(hex));
    const c = Math.hypot(a, b);
    let h = c > 0.02 ? Math.atan2(b, a) : (previous ?? 0);
    if (previous !== null) {
      while (h - previous > Math.PI) h -= Math.PI * 2;
      while (h - previous < -Math.PI) h += Math.PI * 2;
    }
    previous = h;
    return [L, c, h];
  });
}

export const mount: Mount = (host, colors) => {
  const made = createCanvas(host, { alpha: true, premultipliedAlpha: true });
  if (!made) return () => {};
  const { canvas, gl } = made;
  const program = link(gl, FRAGMENT);
  if (!program) {
    canvas.remove();
    return () => {};
  }
  const u = program.uniforms;
  const vao = gl.createVertexArray();
  const lch = stops(colors);
  const palette = new Float32Array(MAX_STOPS * 3);
  lch.forEach((stop, i) => palette.set(stop, i * 3));

  const state = { clock: Math.random() * 60, px: 0, reach: 0 };

  const track = trackPointer(host, () => loop.wake());
  const loop = run(host, canvas, gl, {
    frame: (dt) => {
      const { pointer } = track;
      const { width, height } = loop.view;
      state.clock += dt * S.speed;
      // Lyset følger pekeren sakte (0,6 s) og synker rolig tilbake når den går (1,4 s). Ingen sprett.
      const follow = 1 - Math.exp(-dt / 0.6);
      if (pointer.inside) state.px += ((pointer.x - 0.5) * (width / height) - state.px) * follow;
      state.reach += ((pointer.inside ? 1 : 0) - state.reach) * (1 - Math.exp(-dt / (pointer.inside ? 0.9 : 1.4)));

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program.program);
      gl.bindVertexArray(vao);
      gl.uniform2f(u.uResolution, canvas.width, canvas.height);
      gl.uniform1f(u.uTime, state.clock);
      gl.uniform3fv(u.uStops, palette);
      gl.uniform1i(u.uStopCount, lch.length);
      gl.uniform1f(u.uAmplitude, S.amplitude);
      gl.uniform1f(u.uBlend, S.blend);
      gl.uniform1f(u.uHeight, S.height);
      gl.uniform1f(u.uScale, S.scale);
      gl.uniform1f(u.uGlow, S.glow);
      gl.uniform1i(u.uLayers, S.layers);
      gl.uniform3f(u.uPointer, state.px, 0, state.reach);
      gl.uniform1f(u.uOpacity, S.opacity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    dispose: () => {
      track.stop();
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program.program);
    },
  });

  return loop.stop;
};
