// Tilpasset fra React Bits (reactbits.dev), © 2026 David Haz, MIT + Commons Clause, se LICENSE-react-bits.md.
// Merknaden står også øverst i shaderen (FRAGMENT): den er en tekststreng, så den følger med i bygget til nettleseren.
// Light Rays: myke lysstråler oppe fra høyre over toppbildet. Filmatisk mal.
//
// Endret fra originalen: vanlig funksjon (lastes med import()), fargen kommer fra temaet, ingen
// pulsering, klikkbølger eller intro (lerretet tones inn i CSS), og lyset legges på bildet med
// mix-blend-mode: screen i stedet for oppå det. Strålene ligger mellom bildet og skyggen (cin-shade),
// så teksten nede til venstre beholder kontrasten. Pekeren bøyer strålene litt mot seg og kaster en
// svak skygge i dem.

import { createCanvas, link, rgb, run, trackPointer, type Mount } from "./gl";

// Innstillingene til den filmatiske malen.
const S = {
  anchor: [0.86, -0.2],
  tilt: (22 * Math.PI) / 180, // mot venstre
  speed: 0.6,
  spread: 0.45,
  length: 2.2,
  density: 1,
  sharpness: 0.6,
  glow: 0.45,
  haze: 0.3,
  intensity: 1.05,
  opacity: 0.85,
  fade: 1.2,
  influence: 0.1,
};

const FRAGMENT = `#version 300 es
// React Bits (https://reactbits.dev): Light Rays, adapted. Copyright (c) 2026 David Haz. MIT + Commons Clause License: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
precision highp float;
uniform vec2 uResolution;
uniform float uScale;
uniform float uTime;
uniform vec2 uSource;
uniform vec2 uAim;
uniform float uReach;
uniform vec3 uColor;
uniform float uSpread;
uniform float uLength;
uniform float uFade;
uniform float uDensity;
uniform float uSharpness;
uniform float uGlow;
uniform float uHaze;
uniform float uIntensity;
uniform vec4 uShadow;
uniform float uOpacity;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), w.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), w.x), w.y);
}

float shape(float strength, float width) {
  float edge = max(mix(0.5, 0.08, uSharpness), width);
  return mix(strength, smoothstep(0.62 - edge, 0.62 + edge, strength), uSharpness);
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) / uScale;
  vec2 delta = coord - uSource;
  float distance = length(delta);
  vec2 dir = delta / max(distance, 1e-4);
  float angle = dot(dir, uAim);
  float slope = fwidth(angle);
  float depth = distance / uReach;

  float source = exp(-depth * depth * 9.0) * 0.9 + exp(-depth * 3.2) * 0.25;
  float glowLight = uGlow * source * smoothstep(-0.2, 0.6, angle);
  float spread = pow(max(angle, 0.0), 1.0 / uSpread);
  float lengthFalloff = clamp(1.0 - distance / (uReach * uLength), 0.0, 1.0);
  float fadeFalloff = clamp(1.0 - distance / (uReach * uFade), 0.5, 1.0);
  float envelope = spread * lengthFalloff * fadeFalloff;
  if ((envelope * 1.6 + glowLight) * uIntensity < 0.0015) {
    fragColor = vec4(0.0);
    return;
  }

  float phaseA = angle * 36.2214 * uDensity + uTime * 1.5;
  float phaseB = -angle * 21.11349 * uDensity + uTime * 1.5;
  float phaseC = angle * 22.3991 * uDensity + uTime * 1.1;
  float phaseD = -angle * 18.0234 * uDensity + uTime * 1.1;
  float strengthA = clamp(0.75 + 0.15 * sin(phaseA) + 0.2 * cos(phaseB), 0.0, 1.0);
  float strengthB = clamp(0.75 + 0.15 * sin(phaseC) + 0.2 * cos(phaseD), 0.0, 1.0);
  float widthA = abs(0.15 * 36.2214 * cos(phaseA) + 0.2 * 21.11349 * sin(phaseB)) * uDensity * slope;
  float widthB = abs(0.15 * 22.3991 * cos(phaseC) + 0.2 * 18.0234 * sin(phaseD)) * uDensity * slope;
  float rayLight = envelope * (0.5 * shape(strengthA, widthA) + 0.4 * shape(strengthB, widthB));

  if (uHaze > 0.0) {
    float around = atan(uAim.x * dir.y - uAim.y * dir.x, angle);
    vec2 drift = vec2(around * 2.2 + uTime * 0.035, depth * 2.6 - uTime * 0.11);
    float fog = 0.65 * valueNoise(drift * vec2(3.0, 1.0)) + 0.35 * valueNoise(drift * vec2(7.0, 2.3) + 4.1);
    rayLight *= mix(1.0, 0.25 + 1.2 * fog, uHaze);
  }

  if (uShadow.z > 0.0) {
    vec2 toCursor = uShadow.xy - uSource;
    float cursorDistance = length(toCursor);
    float along = dot(delta, toCursor) / max(cursorDistance * cursorDistance, 1e-4);
    float side = abs(delta.x * toCursor.y - delta.y * toCursor.x) / max(cursorDistance, 1e-4);
    float trail = max(along - 1.0, 0.0);
    float width = uShadow.w * along + 0.22 * trail * cursorDistance;
    float behind = smoothstep(0.97, 1.25, along) * exp(-trail * 1.1);
    float shade = (1.0 - smoothstep(width * 0.3, width * 1.6, side)) * behind;
    rayLight *= 1.0 - uShadow.z * 0.62 * shade;
  }

  float light = (rayLight + glowLight) * uIntensity;
  vec3 hue = vec3(0.9) * uColor;
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  float level = light < 0.75 ? light : 0.75 + 0.25 * (1.0 - exp(-(light - 0.75) / 0.25));
  float top = max(hue.r, max(hue.g, hue.b));
  hue = mix(hue, vec3(top), smoothstep(0.8, 1.0, level) * 0.45);
  // Ferdig multiplisert med alfa; lerretet legges på med mix-blend-mode: screen (demo.css), så lyset
  // bare lysner bildet under.
  float alpha = level * uOpacity;
  fragColor = vec4(clamp(hue * alpha + grain, 0.0, alpha), alpha);
}`;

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
  const color = rgb(colors[0]);
  const aim = { x: 0.5, y: 0.5 };
  const shade = { x: 0.5, y: 0.5, presence: 0 };
  let time = Math.random() * 30;

  const track = trackPointer(host, () => loop.wake());
  const loop = run(host, canvas, gl, {
    frame: (dt) => {
      const { pointer } = track;
      const { width, height, ratio } = loop.view;
      // trackPointer har y oppover; strålene regner med y nedover som i CSS.
      const px = pointer.x;
      const py = 1 - pointer.y;
      time += dt * S.speed;
      const steer = 1 - Math.exp(-dt / 0.2);
      aim.x += ((pointer.inside ? px : 0.5) - aim.x) * steer;
      aim.y += ((pointer.inside ? py : 0.5) - aim.y) * steer;
      const glide = 1 - Math.exp(-dt / 0.08);
      shade.x += (px - shade.x) * glide;
      shade.y += (py - shade.y) * glide;
      shade.presence += ((pointer.inside ? 1 : 0) - shade.presence) * (1 - Math.exp(-dt / (pointer.inside ? 0.25 : 0.5)));

      const sourceX = S.anchor[0] * width;
      const sourceY = S.anchor[1] * height;
      let dirX = -Math.sin(S.tilt);
      let dirY = Math.cos(S.tilt);
      const mx = aim.x * width - sourceX;
      const my = aim.y * height - sourceY;
      const ml = Math.hypot(mx, my) || 1;
      const bx = dirX + (mx / ml - dirX) * S.influence;
      const by = dirY + (my / ml - dirY) * S.influence;
      const bl = Math.hypot(bx, by) || 1;
      dirX = bx / bl;
      dirY = by / bl;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program.program);
      gl.bindVertexArray(vao);
      gl.uniform2f(u.uResolution, canvas.width, canvas.height);
      gl.uniform1f(u.uScale, ratio);
      gl.uniform1f(u.uTime, time);
      gl.uniform2f(u.uSource, sourceX, sourceY);
      gl.uniform2f(u.uAim, dirX, dirY);
      gl.uniform1f(u.uReach, Math.max(width, height));
      gl.uniform3f(u.uColor, color[0], color[1], color[2]);
      gl.uniform1f(u.uSpread, S.spread);
      gl.uniform1f(u.uLength, S.length);
      gl.uniform1f(u.uFade, S.fade);
      gl.uniform1f(u.uDensity, S.density);
      gl.uniform1f(u.uSharpness, S.sharpness);
      gl.uniform1f(u.uGlow, S.glow);
      gl.uniform1f(u.uHaze, S.haze);
      gl.uniform1f(u.uIntensity, S.intensity);
      gl.uniform4f(u.uShadow, shade.x * width, shade.y * height, shade.presence, 16);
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
