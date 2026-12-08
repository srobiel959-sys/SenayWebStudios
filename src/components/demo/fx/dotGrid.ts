// Tilpasset fra React Bits (reactbits.dev), © 2026 David Haz, MIT + Commons Clause, se LICENSE-react-bits.md.
// Merknaden står også øverst i shaderen (FRAGMENT): den er en tekststreng, så den følger med i bygget til nettleseren.
// Dot Grid: et rutenett av prikker som skyves unna pekeren og glir tilbake. Bento-malen, i tittelruten.
//
// Endret fra originalen: vanlig funksjon (lastes med import()), fargene kommer fra temaet og er
// sjekket mot teksten (palette.ts). Fjærene er kritisk dempet (bounce 0, ingen kobling mellom
// prikkene), så de glir tilbake uten å svinge forbi («aldri sprett»); ingen klikkbølger og ingen
// intro (originalens intro bruker backOut, som spretter). Løkka stopper helt når prikkene står stille.

import { createCanvas, link, rgb, run, type Mount } from "./gl";

// Innstillingene til bento: små, tette prikker og en rolig retur (0,8 s).
const S = { dotSize: 3, gap: 20, proximity: 120, strength: 0.6, returnDuration: 0.8, swell: 0.6, stretch: 0.4, glow: 0.35 };

const VERTEX = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aMotion;
layout(location = 2) in vec2 aState;
uniform vec2 uResolution;
uniform float uSize;
uniform float uSwell;
uniform float uStretch;
uniform float uGlow;
out vec2 vLocal;
out float vLength;
out float vRadius;
out float vEnergy;
void main() {
  float energy = aState.x;
  float radius = 0.5 * uSize * aState.y * (1.0 + uSwell * energy);
  float speed = length(aMotion.zw);
  float angle = speed > 0.001 ? atan(aMotion.w, aMotion.z) : 0.0;
  float axis = floor(angle / 1.5707963 + 0.5) * 1.5707963;
  angle = axis + (angle - axis) * smoothstep(8.0, 70.0, speed);
  vec2 dir = vec2(cos(angle), sin(angle));
  float halfLength = min(uSize * 2.0, speed * uStretch * 0.02);
  float pad = radius * (1.0 + uGlow * energy * 2.5) + 2.0;
  vec2 local = aCorner * vec2(halfLength + pad, pad);
  vec2 point = aMotion.xy + dir * local.x + vec2(-dir.y, dir.x) * local.y;
  vLocal = local;
  vLength = halfLength;
  vRadius = radius;
  vEnergy = energy;
  vec2 clip = point / uResolution * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
// React Bits (https://reactbits.dev): Dot Grid, adapted. Copyright (c) 2026 David Haz. MIT + Commons Clause License: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
precision highp float;
in vec2 vLocal;
in float vLength;
in float vRadius;
in float vEnergy;
uniform vec3 uBase;
uniform vec3 uActive;
uniform float uGlow;
out vec4 outColor;
void main() {
  float d = length(vec2(max(abs(vLocal.x) - vLength, 0.0), vLocal.y)) - vRadius;
  float aa = max(fwidth(d), 0.0001);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);
  float halo = uGlow * vEnergy * 0.5 * exp(-max(d, 0.0) / max(vRadius * 1.3, 0.6));
  float alpha = body + (1.0 - body) * halo;
  vec3 color = mix(uBase, uActive, clamp(vEnergy * 1.2, 0.0, 1.0));
  outColor = vec4(color * alpha, alpha);
}`;

const smootherstep = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
};

export const mount: Mount = (host, colors) => {
  const made = createCanvas(host, { alpha: true, premultipliedAlpha: true });
  if (!made) return () => {};
  const { canvas, gl } = made;
  const program = link(gl, FRAGMENT, VERTEX);
  if (!program) {
    canvas.remove();
    return () => {};
  }
  const u = program.uniforms;
  const [base, active] = colors.map(rgb);

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const cornerBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const instanceBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 0);
  gl.vertexAttribDivisor(1, 1);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 24, 16);
  gl.vertexAttribDivisor(2, 1);
  gl.bindVertexArray(null);

  const grid = { count: 0, cols: 1, rows: 1 };
  let rest = new Float32Array(0);
  let offset = new Float32Array(0);
  let velocity = new Float32Array(0);
  let energy = new Float32Array(0);
  let instances = new Float32Array(0);
  // Pekeren i CSS-piksler i forhold til flaten, med fart (px/s) som dempes raskt.
  const pointer = { x: 0, y: 0, vx: 0, vy: 0, time: 0, inside: false, presence: 0 };

  // Kritisk dempet fjær: ζ = 1 gir raskest mulig retur uten å svinge forbi.
  const omega = 4 / S.returnDuration;
  const stiffness = omega * omega;
  const damping = 2 * omega;

  const rebuild = (width: number, height: number) => {
    const cell = S.dotSize + S.gap;
    const cols = Math.max(1, Math.floor((width + S.gap) / cell));
    const rows = Math.max(1, Math.floor((height + S.gap) / cell));
    const startX = (width - (cols * cell - S.gap)) / 2 + S.dotSize / 2;
    const startY = (height - (rows * cell - S.gap)) / 2 + S.dotSize / 2;
    const count = cols * rows;
    rest = new Float32Array(count * 2);
    offset = new Float32Array(count * 2);
    velocity = new Float32Array(count * 2);
    energy = new Float32Array(count);
    instances = new Float32Array(count * 6);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const index = (row * cols + col) * 2;
        rest[index] = startX + col * cell;
        rest[index + 1] = startY + row * cell;
      }
    }
    Object.assign(grid, { count, cols, rows });
    gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, instances.byteLength, gl.DYNAMIC_DRAW);
  };

  const step = (dt: number) => {
    const speed = Math.hypot(pointer.vx, pointer.vy);
    const drive = pointer.inside ? 6500 * Math.tanh(speed / 900) * S.strength : 0;
    const dirX = speed > 0.001 ? pointer.vx / speed : 0;
    const dirY = speed > 0.001 ? pointer.vy / speed : 0;
    const steps = Math.min(24, Math.max(1, Math.ceil(dt * 120)));
    const h = dt / steps;
    for (let i = 0; i < grid.count; i++) {
      const index = i * 2;
      let fx = 0;
      let fy = 0;
      if (drive > 0) {
        const ex = rest[index] + offset[index] - pointer.x;
        const ey = rest[index + 1] + offset[index + 1] - pointer.y;
        const distance = Math.hypot(ex, ey);
        if (distance < S.proximity) {
          const weight = smootherstep(1 - distance / S.proximity) * drive;
          const nx = distance > 0.001 ? ex / distance : 0;
          const ny = distance > 0.001 ? ey / distance : 0;
          fx = weight * (dirX + nx * 0.6);
          fy = weight * (dirY + ny * 0.6);
        }
      }
      for (let n = 0; n < steps; n++) {
        velocity[index] += (fx - stiffness * offset[index] - damping * velocity[index]) * h;
        velocity[index + 1] += (fy - stiffness * offset[index + 1] - damping * velocity[index + 1]) * h;
        offset[index] += velocity[index] * h;
        offset[index + 1] += velocity[index + 1] * h;
      }
      energy[i] = Math.min(
        1,
        (Math.hypot(velocity[index], velocity[index + 1]) / 380) * 0.85 + (Math.hypot(offset[index], offset[index + 1]) / ((S.dotSize + S.gap) * 2.2)) * 0.35,
      );
    }
    const decay = 1 - Math.exp(-dt / 0.08);
    pointer.vx -= pointer.vx * decay;
    pointer.vy -= pointer.vy * decay;
    pointer.presence += ((pointer.inside ? 1 : 0) - pointer.presence) * (1 - Math.exp(-dt / 0.2));
  };

  const draw = () => {
    const { width, height } = loop.view;
    for (let i = 0; i < grid.count; i++) {
      const index = i * 2;
      const x = rest[index] + offset[index];
      const y = rest[index + 1] + offset[index + 1];
      let glowing = energy[i];
      if (pointer.presence > 0.001) {
        const distance = Math.hypot(x - pointer.x, y - pointer.y);
        if (distance < S.proximity) glowing = Math.max(glowing, smootherstep(1 - distance / S.proximity) * 0.4 * pointer.presence);
      }
      const target = i * 6;
      instances[target] = x;
      instances[target + 1] = y;
      instances[target + 2] = velocity[index];
      instances[target + 3] = velocity[index + 1];
      instances[target + 4] = glowing;
      instances[target + 5] = 1;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(program.program);
    gl.uniform2f(u.uResolution, width, height);
    gl.uniform1f(u.uSize, S.dotSize);
    gl.uniform1f(u.uSwell, S.swell);
    gl.uniform1f(u.uStretch, S.stretch);
    gl.uniform1f(u.uGlow, S.glow);
    gl.uniform3fv(u.uBase, base);
    gl.uniform3fv(u.uActive, active);
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, instances);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, grid.count);
    gl.bindVertexArray(null);
  };

  const settled = () => {
    if (Math.abs(pointer.vx) + Math.abs(pointer.vy) > 1) return false;
    if (Math.abs((pointer.inside ? 1 : 0) - pointer.presence) > 0.002) return false;
    for (let i = 0; i < offset.length; i++) {
      if (Math.abs(offset[i]) > 0.02 || Math.abs(velocity[i]) > 0.5) return false;
    }
    return true;
  };

  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const rect = host.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
    const now = performance.now();
    if (inside && pointer.inside && pointer.time) {
      const dt = Math.max(1, now - pointer.time) / 1000;
      pointer.vx = (x - pointer.x) / dt;
      pointer.vy = (y - pointer.y) / dt;
    }
    pointer.x = x;
    pointer.y = y;
    pointer.time = now;
    if (inside || pointer.inside) {
      pointer.inside = inside;
      loop.wake();
    }
  };
  const leave = () => {
    pointer.inside = false;
    loop.wake();
  };
  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);

  const loop = run(host, canvas, gl, {
    resize: (view) => rebuild(view.width, view.height),
    frame: (dt) => {
      step(dt);
      draw();
      return !settled();
    },
    dispose: () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      gl.deleteBuffer(cornerBuffer);
      gl.deleteBuffer(instanceBuffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program.program);
    },
  });

  return loop.stop;
};
