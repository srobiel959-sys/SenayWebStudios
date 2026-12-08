// Tilpasset fra React Bits (reactbits.dev), © 2026 David Haz, MIT + Commons Clause, se LICENSE-react-bits.md.
// Merknaden står også øverst i shaderen (FRAGMENT): den er en tekststreng, så den følger med i bygget til nettleseren.
// Silk: myk silke som bølger sakte. Magasinmalen, bak mastheaden og teksten.
//
// Endret fra originalen: vanlig funksjon (lastes med import()), og fargingen er skrevet om. Originalen
// gjør foldene opptil 40 % mørkere enn fargen og glansen hvit; her ligger hver piksel mellom tre farger
// fra temaet som alle er sjekket mot teksten (palette.ts), så teksten oppå alltid er lesbar. Ingen
// bloom-pass, ingen klikkbølger og ingen intro. Pekeren drar litt i stoffet og flytter lyset.

import { createCanvas, link, rgb, run, trackPointer, type Mount } from "./gl";

// Innstillingene til magasinet: rolig fart, store folder, lite krusning.
const S = { speed: 3, scale: 1, rotation: -0.35, wave: 1, ripple: 0.5, depth: 0.5, sheen: 0.5, grain: 0.012 };
const DEFAULT_LIGHT = [-0.55, 0.7];
const LIGHT_TILT = Math.hypot(DEFAULT_LIGHT[0], DEFAULT_LIGHT[1]);

const FRAGMENT = `#version 300 es
// React Bits (https://reactbits.dev): Silk, adapted. Copyright (c) 2026 David Haz. MIT + Commons Clause License: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
precision highp float;
uniform vec2 uView;
uniform float uScale;
uniform float uRotation;
uniform float uTime;
uniform float uWave;
uniform float uRipple;
uniform vec4 uPointer;
uniform vec2 uDrag;
uniform vec3 uFold;
uniform vec3 uMid;
uniform vec3 uSheen;
uniform float uDepth;
uniform float uShine;
uniform float uGrain;
uniform vec3 uLight;
uniform vec2 uStep;
out vec4 outColor;

const float e = 2.71828182845904523536;

float noise(vec2 texCoord) {
  vec2 r = (e * sin(e * texCoord));
  return fract(r.x * r.y * (1.0 + texCoord.x));
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c) * uv;
}

vec2 bend(vec2 uv) {
  vec2 aspect = vec2(uView.x / uView.y, 1.0);
  vec2 offset = (uv - uPointer.xy) * aspect;
  float touch = uPointer.z * exp(-dot(offset, offset) / (uPointer.w * uPointer.w));
  return uv - uDrag * touch;
}

float silk(vec2 vUv) {
  vec2 uv = rotateUvs(vUv * uScale, uRotation);
  vec2 tex = uv * uScale;
  tex.y += 0.03 * uWave * sin(8.0 * tex.x - uTime);
  return 0.6 + 0.4 * sin(5.0 * (tex.x + tex.y + cos(3.0 * tex.x + 5.0 * tex.y) + 0.02 * uTime) + uRipple * sin(20.0 * (tex.x + tex.y - 0.1 * uTime)));
}

void main() {
  vec2 vUv = gl_FragCoord.xy / uView;
  vec2 coord = bend(vUv);
  float pattern = silk(coord);
  float n = clamp((pattern - 0.2) / 0.8, 0.0, 1.0);

  float gx = silk(coord + vec2(uStep.x, 0.0)) - pattern;
  float gy = silk(coord + vec2(0.0, uStep.y)) - pattern;
  vec3 normal = normalize(vec3(-gx * 26.0, -gy * 26.0, 1.0));
  vec3 toLight = normalize(vec3(uLight.xy, 0.85));
  float relief = 1.0 + (dot(normal, toLight) - toLight.z) * 1.8 * uDepth;
  vec3 halfway = normalize(toLight + vec3(0.0, 0.0, 1.0));
  float gloss = pow(max(dot(normal, halfway), 0.0), 48.0) * smoothstep(0.25, 0.85, n);
  float shine = (gloss * 0.85 + pow(n, 5.0) * 0.4) * uShine * (1.0 + uLight.z * 0.6);

  // Skyggen (fold) → midten → glansen. Alt holdes mellom de tre fargene.
  float t = clamp(smoothstep(0.28, 0.9, pattern) * mix(1.0, relief, 0.6), 0.0, 1.0);
  vec3 color = t < 0.5 ? mix(uFold, uMid, t * 2.0) : mix(uMid, uSheen, t * 2.0 - 1.0);
  color = mix(color, uSheen, clamp(smoothstep(0.72, 0.98, pattern) * 0.8 + shine * 0.25, 0.0, 1.0));
  float grain = noise(gl_FragCoord.xy) + noise(gl_FragCoord.xy * 0.63 + vec2(17.0, 41.0)) - 1.0;
  outColor = vec4(clamp(color + grain * uGrain, 0.0, 1.0), 1.0);
}`;

export const mount: Mount = (host, colors) => {
  const made = createCanvas(host, { alpha: false });
  if (!made) return () => {};
  const { canvas, gl } = made;
  const program = link(gl, FRAGMENT);
  if (!program) {
    canvas.remove();
    return () => {};
  }
  const u = program.uniforms;
  const vao = gl.createVertexArray();
  const [fold, mid, sheen] = colors.map(rgb);

  const state = { flow: Math.random() * 20, touch: 0, x: 0.5, y: 0.5, dragX: 0, dragY: 0, lightX: DEFAULT_LIGHT[0], lightY: DEFAULT_LIGHT[1] };

  const track = trackPointer(host, () => loop.wake());
  const loop = run(host, canvas, gl, {
    frame: (dt) => {
      const { pointer } = track;
      const { width, height, ratio } = loop.view;
      state.flow += dt * 0.1 * S.speed;

      // Pekeren: stoffet dras litt etter den, og lyset snur seg mot den. Alt glir og roer seg (ingen sprett).
      if (pointer.inside && state.touch < 0.01) {
        state.x = pointer.x;
        state.y = pointer.y;
      }
      const follow = 1 - Math.exp(-dt * 10);
      const prevX = state.x;
      const prevY = state.y;
      state.x += (pointer.x - state.x) * follow;
      state.y += (pointer.y - state.y) * follow;
      const velX = ((state.x - prevX) / Math.max(dt, 0.001)) * (width / height);
      const velY = (state.y - prevY) / Math.max(dt, 0.001);
      const drag = 1 - Math.exp(-dt * 4);
      state.dragX += (Math.max(-0.06, Math.min(0.06, velX * 0.03)) - state.dragX) * drag;
      state.dragY += (Math.max(-0.06, Math.min(0.06, velY * 0.03)) - state.dragY) * drag;
      state.touch += ((pointer.inside ? 1 : 0) - state.touch) * (1 - Math.exp(-dt * (pointer.inside ? 3.5 : 1.4)));
      let goalX = DEFAULT_LIGHT[0];
      let goalY = DEFAULT_LIGHT[1];
      if (pointer.inside) {
        const aimX = (pointer.x - 0.5) * (width / height);
        const aimY = pointer.y - 0.5;
        const reach = Math.hypot(aimX, aimY);
        if (reach > 0.04) {
          goalX = (aimX / reach) * LIGHT_TILT;
          goalY = (aimY / reach) * LIGHT_TILT;
        }
      }
      const turn = 1 - Math.exp(-dt * 3);
      state.lightX += (goalX - state.lightX) * turn;
      state.lightY += (goalY - state.lightY) * turn;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program.program);
      gl.bindVertexArray(vao);
      gl.uniform2f(u.uView, canvas.width, canvas.height);
      gl.uniform1f(u.uScale, S.scale);
      gl.uniform1f(u.uRotation, S.rotation);
      gl.uniform1f(u.uTime, state.flow);
      gl.uniform1f(u.uWave, S.wave);
      gl.uniform1f(u.uRipple, S.ripple);
      gl.uniform4f(u.uPointer, state.x, state.y, state.touch, 0.32);
      gl.uniform2f(u.uDrag, state.dragX, state.dragY);
      gl.uniform3fv(u.uFold, fold);
      gl.uniform3fv(u.uMid, mid);
      gl.uniform3fv(u.uSheen, sheen);
      gl.uniform1f(u.uDepth, S.depth);
      gl.uniform1f(u.uShine, S.sheen);
      gl.uniform1f(u.uGrain, S.grain);
      gl.uniform3f(u.uLight, state.lightX, state.lightY, state.touch);
      gl.uniform2f(u.uStep, ratio / canvas.width, ratio / canvas.height);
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
