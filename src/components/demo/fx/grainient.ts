// Tilpasset fra React Bits (reactbits.dev), © 2026 David Haz, MIT + Commons Clause, se LICENSE-react-bits.md.
// Merknaden står også øverst i shaderen (FIELD): den er en tekststreng, så den følger med i bygget til nettleseren.
// Grainient: en kornete gradient som flyter sakte. Plakatmalen: hele toppen i primærfargen.
//
// Endret fra originalen: vanlig funksjon i stedet for React-komponent (lastes med import()),
// fargene kommer fra temaet, fast korn (ikke flimrende), ingen klikkvirvel og ingen intro
// (lerretet tones inn i CSS). Pekeren rører litt i fargene og roer seg igjen.

import { createCanvas, link, oklab, rgb, run, trackPointer, type Mount } from "./gl";

const MAX_COLORS = 8;
const MAX_STIRS = 24;
const STIR_LIFE = 1.3;
const STIR_STEP = 0.06;

// Innstillingene til plakaten: rolig flyt, litt silke, fint korn. Silken og kornet holdes lave, så
// teksten oppå beholder kontrasten (fx-check måler den).
const S = { angle: 55, speed: 1, flow: 0.8, scale: 1, softness: 1, silk: 0.18, grain: 0.04, grainSize: 1.2, stir: 0.8 };

const FIELD = `#version 300 es
// React Bits (https://reactbits.dev): Grainient, adapted. Copyright (c) 2026 David Haz. MIT + Commons Clause License: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
precision highp float;
precision highp int;
uniform float uAspect;
uniform float uTime;
uniform vec3 uRamp[8];
uniform int uCount;
uniform vec2 uDir;
uniform float uExtent;
uniform float uSoftness;
uniform float uFlow;
uniform float uScale;
uniform float uSilk;
uniform vec4 uStir[24];
uniform float uStirWeight[24];
in vec2 vUv;
out vec4 outColor;

vec2 hash2(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash2(i), f);
  float b = dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec2 drift(vec2 p, float t) {
  vec2 w1 = vec2(
    noise(p * 0.85 + vec2(t * 0.11, t * 0.07)),
    noise(p * 0.85 + vec2(4.1, 1.7) - vec2(t * 0.08, t * 0.12))
  );
  vec2 w2 = vec2(
    noise(p * 1.55 + w1 * 1.8 + vec2(1.3, 7.1) + t * 0.05),
    noise(p * 1.55 + w1 * 1.8 + vec2(6.4, 2.2) - t * 0.06)
  );
  return (w1 - 0.5) * 1.1 + (w2 - 0.5) * 0.55;
}

float coord(vec2 p) {
  vec2 q = p / uScale + vec2(-uDir.y, uDir.x) * uTime * 0.45;
  vec2 w = p + drift(q, uTime) * uFlow * uScale;
  return dot(w, uDir) / uExtent + 0.5;
}

vec3 labToRgb(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  for (int i = 0; i < 24; i++) {
    float w = uStirWeight[i];
    if (w <= 0.0) continue;
    vec2 d = p - uStir[i].xy;
    p -= uStir[i].zw * w * exp(-dot(d, d) / 0.045);
  }
  float raw = coord(p);
  float s = clamp(raw, 0.0, 1.0);
  float scaled = s * float(uCount - 1);
  int index = int(min(floor(scaled), float(uCount - 2)));
  float f = scaled - float(index);
  float edge = max(uSoftness * 0.5, fwidth(scaled) * 0.75);
  float shaped = smoothstep(0.5 - edge, 0.5 + edge, f);
  vec3 from = uRamp[0];
  vec3 to = uRamp[1];
  for (int i = 0; i < 7; i++) {
    if (i == index) {
      from = uRamp[i];
      to = uRamp[i + 1];
    }
  }
  vec3 lab = mix(from, to, shaped);
  if (uSilk > 0.0) {
    vec2 grad = vec2(coord(p + vec2(0.004, 0.0)) - raw, coord(p + vec2(0.0, 0.004)) - raw) / 0.004;
    vec2 slope = grad * sin(3.14159265 * clamp(raw, 0.0, 1.0)) * uSilk * 4.0;
    vec3 normal = normalize(vec3(-slope, 1.0));
    vec3 light = normalize(vec3(-uDir.y, uDir.x, 1.2));
    float diffuse = dot(normal, light) - light.z;
    lab = uRamp[0] + (lab - uRamp[0]) * (1.0 + (diffuse * 0.35 + max(diffuse, 0.0) * diffuse * 0.6) * uSilk);
  }
  outColor = vec4(encode(labToRgb(lab)), 1.0);
}`;

const COMPOSITE = `#version 300 es
precision highp float;
uniform sampler2D uField;
uniform float uGrain;
uniform float uGrainSize;
in vec2 vUv;
out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float clump(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec3 color = texture(uField, vUv).rgb;
  vec2 pixel = gl_FragCoord.xy;
  float fine = hash(pixel) + hash(pixel + 7.13) - 1.0;
  float coarse = (clump(pixel / max(uGrainSize, 1.0)) - 0.5) * 2.0;
  float grain = mix(fine, coarse, clamp(uGrainSize - 1.0, 0.0, 1.0) * 0.8);
  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color += grain * uGrain * (0.45 + 2.2 * luma * (1.0 - luma));
  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`;

type Sample = { x: number; y: number; vx: number; vy: number; age: number; grow: number; done: boolean };

export const mount: Mount = (host, colors) => {
  const made = createCanvas(host, { alpha: false });
  if (!made) return () => {};
  const { canvas, gl } = made;
  const field = link(gl, FIELD);
  const composite = link(gl, COMPOSITE);
  if (!field || !composite) {
    canvas.remove();
    return () => {};
  }
  const fu = field.uniforms;
  const cu = composite.uniforms;

  const vao = gl.createVertexArray();
  const target = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, target);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const buffer = gl.createFramebuffer();
  const fieldSize = { width: 0, height: 0 };

  // Rampen går fram og tilbake, så kantene møtes i samme farge.
  const stops = colors.slice(0, MAX_COLORS);
  const ramp = new Float32Array(MAX_COLORS * 3);
  stops.forEach((hex, i) => ramp.set(oklab(rgb(hex)), i * 3));

  const radians = (S.angle * Math.PI) / 180;
  const dir = [Math.sin(radians), Math.cos(radians)];
  const stirs = new Float32Array(MAX_STIRS * 4);
  const stirWeights = new Float32Array(MAX_STIRS);
  const trail: Sample[] = [];
  const smooth = { x: 0.5, y: 0.5, inside: false };
  let time = Math.random() * 40; // hvert besøk starter et nytt sted i flyten

  const draw = () => {
    const { width, height, ratio } = loop.view;
    const aspect = width / height;
    gl.bindVertexArray(vao);
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    gl.viewport(0, 0, fieldSize.width, fieldSize.height);
    gl.useProgram(field.program);
    gl.uniform1f(fu.uAspect, aspect);
    gl.uniform1f(fu.uTime, time);
    gl.uniform3fv(fu.uRamp, ramp);
    gl.uniform1i(fu.uCount, stops.length);
    gl.uniform2f(fu.uDir, dir[0], dir[1]);
    gl.uniform1f(fu.uExtent, aspect * Math.abs(dir[0]) + Math.abs(dir[1]));
    gl.uniform1f(fu.uSoftness, S.softness);
    gl.uniform1f(fu.uFlow, S.flow);
    gl.uniform1f(fu.uScale, S.scale);
    gl.uniform1f(fu.uSilk, S.silk);
    gl.uniform4fv(fu.uStir, stirs);
    gl.uniform1fv(fu.uStirWeight, stirWeights);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(composite.program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, target);
    gl.uniform1i(cu.uField, 0);
    gl.uniform1f(cu.uGrain, S.grain);
    gl.uniform1f(cu.uGrainSize, S.grainSize * ratio);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // Pekeren rører i fargene: et spor som tones ut på 1,3 s.
  const stir = (dt: number, aspect: number) => {
    const { pointer } = track;
    if (pointer.inside && !smooth.inside) {
      smooth.x = pointer.x;
      smooth.y = pointer.y;
    }
    smooth.inside = pointer.inside;
    const follow = 1 - Math.exp(-dt / 0.06);
    const px = smooth.x;
    const py = smooth.y;
    smooth.x += (pointer.x - smooth.x) * follow;
    smooth.y += (pointer.y - smooth.y) * follow;
    const vx = ((smooth.x - px) / dt) * aspect;
    const vy = (smooth.y - py) / dt;
    const head = trail[0];
    for (const sample of trail) if (sample.done) sample.age += dt;
    if (pointer.inside && Math.hypot(vx, vy) > 0.02) {
      if (!head || head.done) {
        trail.unshift({ x: 0, y: 0, vx: 0, vy: 0, age: 0, grow: 0, done: false });
        if (trail.length > MAX_STIRS) trail.pop();
      }
      const live = trail[0];
      live.x = (smooth.x - 0.5) * aspect;
      live.y = smooth.y - 0.5;
      live.vx = vx;
      live.vy = vy;
      live.grow = Math.min(1, live.grow + dt / STIR_STEP);
      live.done = live.grow >= 1;
    } else if (head) {
      head.done = true;
    }
    while (trail.length && trail[trail.length - 1].age > STIR_LIFE) trail.pop();
    for (let i = 0; i < MAX_STIRS; i++) {
      const sample = trail[i];
      if (!sample) {
        stirWeights[i] = 0;
        continue;
      }
      const fade = 1 - sample.age / STIR_LIFE;
      const cap = Math.min(1, 2.2 / Math.max(Math.hypot(sample.vx, sample.vy), 0.001));
      stirs.set([sample.x, sample.y, sample.vx * cap, sample.vy * cap], i * 4);
      stirWeights[i] = fade * fade * sample.grow * S.stir * 0.05;
    }
  };

  const track = trackPointer(host, () => loop.wake());
  const loop = run(host, canvas, gl, {
    resize: () => {
      const width = Math.max(1, Math.round(canvas.width / 2));
      const height = Math.max(1, Math.round(canvas.height / 2));
      if (width === fieldSize.width && height === fieldSize.height) return;
      fieldSize.width = width;
      fieldSize.height = height;
      gl.bindTexture(gl.TEXTURE_2D, target);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    },
    frame: (dt) => {
      time += dt * S.speed * 0.16;
      stir(dt, loop.view.width / loop.view.height);
      draw();
      return true;
    },
    dispose: () => {
      track.stop();
      gl.deleteTexture(target);
      gl.deleteFramebuffer(buffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(field.program);
      gl.deleteProgram(composite.program);
    },
  });

  return loop.stop;
};
