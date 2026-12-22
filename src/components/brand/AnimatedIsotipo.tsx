"use client";

import { useEffect, useRef } from "react";
import { OUTER, T } from "@/components/brand/isotipoPaths";
import { STUDIO, createProgram, motionContext, rotation, runWhileVisible } from "@/lib/glStage";
import { signedDistance } from "@/lib/signedDistance";

// Isotipo de Team Celular en 3D: aluminio cepillado y una T de vidrio azul. Al aparecer gira, la corriente
// llega por las pistas hasta cada pin, inunda el marco y enciende la T. Después se balancea, sigue el puntero
// y un toque le da otra vuelta. Sin JS, sin WebGL 2 o con movimiento reducido queda el SVG, quieto.

// Pines del circuito: centro, radio interno y la pista hacia afuera en cuatro puntos (coordenadas del isotipo).
const PADS = [
  { at: [1191.32, 371, 24.2], trace: [1191, 326, 1191, 170, 1301, 60, 1301, -260] },
  { at: [1058.08, 251.99, 31.86], trace: [1058, 193, 1058, 80, 948, -30, 948, -260] },
  { at: [398.37, 643.72, 28.5], trace: [343, 644, 170, 644, 60, 534, -300, 534] },
  { at: [440.42, 1251.96, 21.71], trace: [398, 1252, 210, 1252, 100, 1362, -300, 1362] },
  { at: [1324.56, 1759.31, 24.64], trace: [1324, 1807, 1324, 1940, 1434, 2050, 1434, 2260] },
] as const;

// El shader trabaja con el isotipo centrado y medio alto igual a 1.
const UNIT = 830;
const toUnit = (value: number) => (value - 1000) / UNIT;
const FIELD = { width: 400, height: 480, scale: 0.25 };
const ARRIVAL = 0.85;
const IGNITION = 1.9;

const VERTEX = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uField;
uniform vec2 uSize, uTrace[20];
uniform vec3 uPad[5];
uniform float uScale, uFlood, uIgnite, uAge[5];
uniform mat3 uTurn;
out vec4 outColor;
${STUDIO}

// Distancia en el plano al marco (x) y a la T (y).
vec2 field(vec2 p) {
  vec2 uv = (p * 830. + vec2(800., 960.)) / vec2(1600., 1920.);
  vec2 inside = clamp(uv, .003, .997);
  return texture(uField, inside).rg + length((uv - inside) * vec2(1600., 1920.) / 830.);
}
float extrude(float d, float z, float depth, float bevel) {
  vec2 w = vec2(d + bevel, abs(z) - depth + bevel);
  return min(max(w.x, w.y), 0.) + length(max(w, 0.)) - bevel;
}
vec2 solids(vec3 p) {
  vec2 d = field(p.xy);
  return vec2(extrude(d.x, p.z, .085, .018), extrude(d.y, p.z, .13, .026));
}
float solid(vec3 p) { vec2 d = solids(p); return min(d.x, d.y); }

vec3 surface(vec3 p, vec3 rd) {
  vec2 e = vec2(1., -1.) * .003;
  vec3 n = normalize(e.xyy * solid(p + e.xyy) + e.yyx * solid(p + e.yyx) + e.yxy * solid(p + e.yxy) + e.xxx * solid(p + e.xxx));
  vec2 flat2 = field(p.xy);
  vec2 d = solids(p);
  float near = 9., wave = 0.;
  for (int i = 0; i < 5; i++) {
    float away = length(p.xy - uPad[i].xy);
    near = min(near, away);
    float ring = (away - uAge[i] * 1.7) / .14;
    if (uAge[i] > 0.) wave += exp(-ring * ring - uAge[i] * 1.2);
  }
  float lit = smoothstep(0., .3, uFlood - near);
  float on = smoothstep(0., .3, uIgnite), flash = uIgnite > 0. ? exp(-uIgnite * 2.4) : 0.;
  vec3 col;
  if (d.x < d.y) {
    // Cepillado: vetas finas que abren el reflejo a lo ancho.
    float grain = (fract(sin(floor(p.y * 420.) * 12.9898) * 43758.5453) - .5) * step(.8, abs(n.z));
    vec3 m = normalize(n + vec3(0., grain * .09, 0.));
    vec3 r = transpose(uTurn) * reflect(rd, m), view = transpose(uTurn) * m;
    col = vec3(.1, .115, .14) * (.55 + .45 * max(view.z, 0.)) + studio(r) * (.62 + grain * .16);
    // Canal de luz que copia el contorno por dentro, y el filo por donde corre la onda.
    float groove = abs(flat2.x + .042);
    float channel = smoothstep(.008, .003, groove) * step(.7, abs(n.z));
    col = mix(col, vec3(.01, .015, .03), channel);
    col += (channel * 1.1 + .35 * exp(-groove / .016)) * (lit * .55 + wave * 1.6 + flash) * vec3(.28, .52, 1.);
    col += step(abs(n.z), .7) * (lit * .3 + wave * .8 + flash) * vec3(.12, .3, .95);
  } else {
    vec3 r = transpose(uTurn) * reflect(rd, n);
    float edge = pow(1. - max(dot(n, -rd), 0.), 2.);
    vec3 glass = mix(vec3(.1, .28, 1.), vec3(.38, .58, 1.), smoothstep(.2, -.35, p.y));
    col = glass * (.1 + .72 * on + 1.1 * flash) * (.72 + .28 * smoothstep(-.09, 0., flat2.y));
    col += studio(r) * .25 + edge * vec3(.3, .5, 1.) * (.25 + .6 * on);
  }
  return col;
}

void main() {
  vec2 screen = (gl_FragCoord.xy - .5 * uSize) / uScale * vec2(1., -1.);
  vec3 ro = uTurn * vec3(0., 0., 4.6), rd = uTurn * normalize(vec3(screen, -4.6));
  float pixel = 1.2 / uScale;

  // Fuera de la caja del isotipo no hay nada que recorrer.
  vec3 inv = 1. / rd, a = (-vec3(.84, 1.02, .14) - ro) * inv, b = (vec3(.84, 1.02, .14) - ro) * inv;
  float t = max(max(min(a.x, b.x), min(a.y, b.y)), min(a.z, b.z));
  float end = min(min(max(a.x, b.x), max(a.y, b.y)), max(a.z, b.z));
  float cover = 0., closest = 1e3, at = 0.;
  if (t < end) {
    for (int i = 0; i < 80 && t < end; i++) {
      float d = solid(ro + rd * t);
      if (d < closest) { closest = d; at = t; }
      if (d < .0008) break;
      t += max(d, .0015);
    }
    // El rayo que pasa rozando pinta en parte: suaviza el contorno.
    cover = 1. - smoothstep(.0008, pixel, closest);
  }

  // Luz en el plano del isotipo: halo, pistas, pines y la onda del encendido.
  float plane = -ro.z / rd.z;
  vec2 q = (ro + rd * plane).xy;
  vec3 light = vec3(0.);
  float fade = smoothstep(1.85, 1., length(q));
  for (int i = 0; i < 5; i++) {
    float total = 0.;
    for (int k = 0; k < 3; k++) total += length(uTrace[i * 4 + k + 1] - uTrace[i * 4 + k]);
    float head = total * -uAge[i] / ${ARRIVAL}, start = 0.;
    for (int k = 0; k < 3; k++) {
      vec2 from = uTrace[i * 4 + k], along = uTrace[i * 4 + k + 1] - from;
      float size = length(along), h = clamp(dot(q - from, along) / (size * size), 0., 1.);
      float d = length(q - from - along * h), s = start + h * size;
      light += smoothstep(pixel * 1.4, 0., d - .002) * vec3(.1, .19, .42) * fade;
      if (uAge[i] < 0. && s > head) light += exp((head - s) / .16) * (exp(-d / .007) * vec3(.8, .9, 1.) + .4 * exp(-d / .04) * vec3(.18, .42, 1.)) * fade;
      start += size;
    }
    float pad = length(q - uPad[i].xy) - uPad[i].z, beat = uAge[i] > 0. ? exp(-uAge[i] * 1.8) : 0.;
    float ready = smoothstep(0., .1, uFlood);
    light += smoothstep(pixel, -pixel, pad) * vec3(.62, .78, 1.) * (.12 + .45 * ready + beat);
    light += exp(-max(pad, 0.) / .05) * beat * vec3(.2, .45, 1.) * .8;
  }
  float on = smoothstep(0., .6, uIgnite), radius = length(q);
  light += vec3(.07, .18, .6) * exp(-radius * radius * 1.5) * (.08 + .55 * on);
  if (uIgnite > 0.) {
    float ring = (radius - uIgnite * 1.9) / .045;
    light += exp(-ring * ring - uIgnite * 2.) * vec3(.35, .6, 1.) * fade;
  }

  vec3 col = light * (1. - cover * step(at, plane + .2));
  if (cover > 0.) col += surface(ro + rd * at, rd) * cover;
  // Se funde antes del borde del lienzo.
  vec2 border = min(gl_FragCoord.xy, uSize - gl_FragCoord.xy) / uSize;
  // Tope parejo entre canales, para que el azul no vire a celeste.
  col *= smoothstep(0., .1, min(border.x, border.y)) / max(1., max(col.r, max(col.g, col.b)));
  outColor = vec4(col, max(cover, max(col.r, max(col.g, col.b))));
}`;

// Marco en el canal rojo y T en el verde, como distancia al borde.
function buildField(): Float32Array | null {
  const { width, height, scale } = FIELD;
  const field = new Float32Array(width * height * 2);
  for (const [channel, path] of [OUTER, T].entries()) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.setTransform(scale, 0, 0, scale, -200 * scale, -40 * scale);
    context.fill(new Path2D(path));
    signedDistance(context.getImageData(0, 0, width, height).data, width, height)
      .forEach((distance, i) => { field[i * 2 + channel] = distance / scale / UNIT; });
  }
  return field;
}

export default function AnimatedIsotipo() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current, canvas = canvasRef.current;
    const gl = canvas && motionContext(canvas);
    const program = gl && createProgram(gl, VERTEX, FRAGMENT);
    const field = program && buildField();
    if (!root || !canvas || !gl || !program || !field) return;

    gl.useProgram(program);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const [size, scale, turn, age, flood, ignite] = ["uSize", "uScale", "uTurn", "uAge", "uFlood", "uIgnite"].map(u);
    gl.uniform2fv(u("uTrace"), PADS.flatMap(({ trace }) => trace.map(toUnit)));
    gl.uniform3fv(u("uPad"), PADS.flatMap(({ at: [x, y, r] }) => [toUnit(x), toUnit(y), r / UNIT]));
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, FIELD.width, FIELD.height, 0, gl.RG, gl.FLOAT, field);
    for (const name of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, name, gl.LINEAR);
    for (const name of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, name, gl.CLAMP_TO_EDGE);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    let quality = 1, slow = 0;
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(Math.max(devicePixelRatio, 1.5), 2) * quality;
      canvas.width = Math.round(box.width * ratio);
      canvas.height = Math.round(box.height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(scale, (root.getBoundingClientRect().height / 2) * ratio);
    };

    let playing = false, clock = 0, t = 0, spin = 0, lit = IGNITION;
    const tilt = { x: 0, y: 0, toX: 0, toY: 0 };
    const draw = (delta: number) => {
      // Si el equipo no llega a 30 cuadros por segundo, baja la resolución.
      slow = delta > 0.034 ? slow + 1 : 0;
      if (slow > 20 && quality > 0.5) { quality *= 0.75; slow = 0; resize(); }
      clock += delta;
      if (playing) t += delta;
      tilt.x += (tilt.toX - tilt.x) * 0.06;
      tilt.y += (tilt.toY - tilt.y) * 0.06;
      const left = 1 - Math.min(Math.max((t - spin) / 2.6, 0), 1);
      const yaw = Math.sin(clock * 0.55) * 0.34 + tilt.x - Math.PI * 2 * left ** 3;
      gl.uniformMatrix3fv(turn, true, rotation(yaw, Math.sin(clock * 0.4) * 0.1 + tilt.y));
      gl.uniform1fv(age, PADS.map((_, i) => {
        const since = t - 0.05 - i * 0.12;
        return since < 0 ? -9 : (since % (2.9 + i * 0.37)) - ARRIVAL;
      }));
      gl.uniform1f(flood, (t - ARRIVAL) * 1.5);
      gl.uniform1f(ignite, t - lit);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const stop = runWhileVisible(root, draw, (ratio) => { if (ratio >= 0.35) playing = true; });
    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = root.getBoundingClientRect();
      const reach = (value: number) => Math.max(-1, Math.min(1, value));
      tilt.toX = reach((event.clientX - box.left - box.width / 2) / 500) * 0.5;
      tilt.toY = reach((event.clientY - box.top - box.height / 2) / 400) * -0.3;
    };
    const onClick = () => { if (t > IGNITION + 0.8 && t - spin > 2.6) spin = lit = t; };
    const onLost = () => { stop(); resizer.disconnect(); delete root.dataset.gl; };
    root.dataset.gl = "on";
    addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("click", onClick);
    canvas.addEventListener("webglcontextlost", onLost);
    return () => {
      onLost();
      removeEventListener("pointermove", onMove);
      root.removeEventListener("click", onClick);
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteBuffer(buffer);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="tc-gl relative">
      <svg viewBox="320 170 1360 1660" className="h-auto w-full overflow-visible">
        <defs>
          <linearGradient id="tc-mark-frame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4f7dff" />
            <stop offset="1" stopColor="#1a3fc4" />
          </linearGradient>
          <linearGradient id="tc-mark-t" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a9c2ff" />
            <stop offset="1" stopColor="#3d6bff" />
          </linearGradient>
        </defs>
        <path d={OUTER} fill="url(#tc-mark-frame)" />
        <path d={T} fill="url(#tc-mark-t)" />
        {PADS.map(({ at: [cx, cy, r] }) => <circle key={cx} cx={cx} cy={cy} r={r} fill="#e3ecff" />)}
      </svg>
      <canvas ref={canvasRef} className="pointer-events-none absolute -inset-x-1/2 -inset-y-[36%] h-[172%] w-[200%] max-w-none" />
    </div>
  );
}
