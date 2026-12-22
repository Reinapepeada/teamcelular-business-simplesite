"use client";

import { useEffect, useRef } from "react";
import { BsWhatsapp } from "react-icons/bs";
import { OUTER, T } from "@/components/brand/isotipoPaths";
import { SHARD_STRIDE, buildShards } from "@/lib/glassShards";
import { rotation, runWhileVisible, stageWhenNear } from "@/lib/glStage";

// «Del mostrador a tu WhatsApp» en 3D, disparado por PlayOnView: el celular llega con el vidrio rajado y
// líneas en la pantalla, una luz lo recorre, un círculo marca el daño, sale el módulo viejo, entra el nuevo,
// arranca con la T y avisa por WhatsApp.
// Los tiempos coinciden con los pasos de al lado (tc-story en globals.css).
// Sin JS, sin WebGL 2 o con movimiento reducido se ve el SVG: pantalla nueva encendida y el aviso.
// Es decorativo: la historia la cuentan los pasos.

const SCAN = 1.4;
const FOUND = 2.25;
const LIFT = 3.3;
const LOCK = 4.6;
const POWER = 4.8;

// Medidas del celular en unidades del SVG, con el centro en (160, 300).
const SCREEN = { x: 31, y: 21, width: 258, height: 558, rx: 40 };
const IMPACT = [92, -206] as const;

// Estudio de luces frías: qué refleja el metal o el vidrio según hacia dónde apunta.
const STUDIO = `
vec3 studio(vec3 r) {
  float key = smoothstep(.34, 0., abs(r.x * .8 + r.y * .5 - .36));
  float side = smoothstep(.2, 0., abs(r.x * .9 - r.y * .3 + .72));
  float blue = smoothstep(.5, 0., abs(r.x * .7 - r.y * .6 + .42));
  return key * vec3(.72, .8, .92) + side * vec3(.5, .6, .8) + blue * vec3(.08, .22, .7) + max(-r.y, 0.) * vec3(.1, .12, .16);
}`;

const PROJECT = `
uniform mat3 uTurn; uniform vec3 uMove; uniform vec2 uView;
vec4 project(vec3 world) {
  float w = max((1400. - world.z) / 1400., .2);
  // Profundidad lineal en 1/w: las capas casi pegadas no se pisan al girar.
  return vec4(world.xy * vec2(2., -2.) / uView, 1.142857 * w - .428571, w);
}`;

// Se funde antes del borde del lienzo, para que ningún pedazo quede cortado.
const FADE = `
uniform vec2 uSize;
float fade() {
  vec2 border = min(gl_FragCoord.xy, uSize - gl_FragCoord.xy) / uSize;
  return smoothstep(0., .1, border.x) * smoothstep(0., .06, border.y);
}`;

const BACK_VERTEX = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, .999, 1.); }`;

const BACK_FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uView; uniform float uGlow, uScan, uBeam;
out vec4 outColor;
${FADE}
void main() {
  vec2 p = (gl_FragCoord.xy / uSize - .5) * uView * vec2(1., -1.);
  float halo = exp(-dot(p / vec2(230., 330.), p / vec2(230., 330.)));
  float line = abs(p.y - uScan);
  float reach = exp(-pow(abs(p.x) / 235., 4.));
  vec3 col = vec3(.09, .24, .8) * halo * uGlow
    + uBeam * reach * (exp(-line / 1.3) * vec3(.7, .85, 1.) + .35 * exp(-line / 16.) * vec3(.15, .4, 1.));
  col *= fade();
  outColor = vec4(col, max(col.r, max(col.g, col.b)));
}`;

const BODY_VERTEX = `#version 300 es
in vec3 aPos; in vec3 aNormal;
${PROJECT}
out vec3 vPos, vNormal, vWorld;
void main() {
  vPos = aPos;
  vNormal = uTurn * aNormal;
  vWorld = uTurn * aPos + uMove;
  gl_Position = project(vWorld);
}`;

const BODY_FRAGMENT = `#version 300 es
precision highp float;
in vec3 vPos, vNormal, vWorld;
uniform float uScan, uBeam, uGlow, uShow;
out vec4 outColor;
${STUDIO}
${FADE}
float band(float y, float from, float to) { return smoothstep(from - .8, from + .8, y) * smoothstep(to + .8, to - .8, y); }
void main() {
  vec3 n = normalize(vNormal), v = normalize(vec3(0., 0., 1400.) - vWorld);
  float front = step(14.9, vPos.z), side = smoothstep(11., 9., abs(vPos.z));
  vec3 metal = vec3(.14, .155, .18) * (.5 + .5 * max(dot(n, v), 0.)) + studio(reflect(-v, n)) * .85;
  // Botones, SIM y las líneas de antena, pintados sobre el canto.
  float left = step(vPos.x, -139.), right = step(139., vPos.x), strip = smoothstep(6., 5., abs(vPos.z));
  float keys = left * (band(vPos.y, -188., -162.) + band(vPos.y, -140., -92.) + band(vPos.y, -80., -32.)) + right * band(vPos.y, -118., -40.);
  metal *= 1. + keys * strip * .7;
  metal *= 1. - .6 * (left + right) * side * (band(abs(vPos.y), 219., 221.5));
  vec3 col = mix(metal, vec3(.012, .013, .016) + studio(reflect(-v, n)) * .05, front);
  float line = abs(vWorld.y - uScan);
  col += uBeam * (exp(-line / 2.) * vec3(.7, .85, 1.) + .5 * exp(-line / 26.) * vec3(.12, .34, 1.));
  col += (1. - front) * uGlow * vec3(.03, .09, .32);
  float alpha = uShow * fade();
  outColor = vec4(min(col, 1.) * alpha, alpha);
}`;

const SCREEN_VERTEX = `#version 300 es
in vec2 aPos; in vec3 aSeed; in vec4 aEdge;
uniform highp int uLayer;
uniform float uOut, uPane;
${PROJECT}
out vec2 vPos; out vec3 vNormal, vWorld, vSeed; out vec4 vEdge;
void main() {
  // El módulo viejo sale hacia la izquierda y el nuevo entra desde la derecha, inclinados como al despegarlos.
  float away = uLayer == 0 ? -uOut : uLayer == 1 ? uPane : 0.;
  float angle = away * .8, c = cos(angle), n = sin(angle);
  vec3 local = vec3(aPos.x * c + away * abs(away) * 250., aPos.y - abs(away) * 40., 15.2 + abs(away) * 190. + aPos.x * n);
  if (uLayer == 2) local.z = 11.;
  vec3 normal = vec3(-n, 0., c);
  vPos = aPos; vEdge = aEdge; vSeed = aSeed;
  vNormal = uTurn * normal;
  vWorld = uTurn * local + uMove;
  gl_Position = project(vWorld);
}`;

const SCREEN_FRAGMENT = `#version 300 es
precision highp float;
in vec2 vPos; in vec3 vNormal, vWorld, vSeed; in vec4 vEdge;
uniform highp int uLayer;
uniform float uScan, uBeam, uOn, uLock, uTime, uShow, uPane, uOut, uFound;
uniform vec2 uImpact;
uniform sampler2D uArt;
out vec4 outColor;
${STUDIO}
${FADE}

vec3 wallpaper(vec2 p) {
  float d = length((p - vec2(0., -.64)) / vec2(1.9, 1.9));
  vec3 col = mix(vec3(.18, .42, 1.), vec3(.06, .165, .48), smoothstep(0., .38, d));
  col = mix(col, vec3(.02, .043, .133), smoothstep(.38, .75, d));
  return mix(col, vec3(.008, .012, .035), smoothstep(.75, 1., d));
}
float segment(float value, float at, float width) { return smoothstep(width, width * .3, abs(value - at)); }

void main() {
  vec2 corner = abs(vPos) - vec2(129., 279.) + 40.;
  float border = length(max(corner, 0.)) + min(max(corner.x, corner.y), 0.) - 40.;
  float alpha = 1. - smoothstep(-.8, .2, border);
  if (alpha < .01) discard;
  vec3 art = texture(uArt, vPos / vec2(258., 558.) + .5).rgb;
  vec3 n = normalize(vNormal);
  if (n.z < 0.) n = -n;
  vec3 v = normalize(vec3(0., 0., 1400.) - vWorld);
  float line = abs(vWorld.y - uScan);
  // Lo de adentro: placa, batería y conectores dibujados con luz.
  vec3 inside = vec3(.016, .024, .05) + art.b * vec3(.34, .6, 1.);
  vec3 col;

  if (uLayer == 2) {
    col = inside * .85;
  } else if (uLayer == 0) {
    // Pantalla muerta: vidrio negro y limpio, con la telaraña solo alrededor del golpe.
    vec2 hit = vPos - uImpact;
    float near = exp(-length(hit) / 120.);
    n = normalize(n + vec3((vSeed.xy - .5) * .3 * near, 0.));
    float edge = min(min(vEdge.x, vEdge.y), min(vEdge.z, vEdge.w));
    float shine = dot(studio(reflect(-v, n)), vec3(.4, .4, .2));
    col = vec3(.02, .023, .03) + shine * (.05 + .3 * near);
    // Líneas del módulo fallado, que parpadean.
    float flicker = .55 + .45 * step(.35, fract(sin(floor(uTime * 11.) * 91.7) * 4375.5));
    float alive = flicker * (1. - smoothstep(0., .25, uOut));
    col += alive * (segment(vPos.x, 30., 2.) * vec3(.29, 1., .54) + segment(vPos.x, 38., 1.4) * vec3(1., .31, .85) * .9 + segment(vPos.x, -52., 1.2) * vec3(.29, 1., .54) * .5);
    // La luz atraviesa el vidrio y deja ver lo de adentro alrededor de la línea.
    col = mix(col, inside * 1.25, min(uBeam * exp(-line / 105.) * 1.2, .9));
    col += (1. - smoothstep(.2, 1.3, edge)) * smoothstep(.13, .5, near) * vec3(.82, .87, .93);
    // Daño encontrado: el círculo se cierra sobre el golpe y late hasta que sale el módulo.
    if (uFound > 0.) {
      float pop = min(uFound / .3, 1.), r = length(hit);
      float radius = 31. * (1. + 1.6 * pow(1. - pop, 3.)), show = pop * (1. - smoothstep(.1, .5, uOut));
      float beat = fract(max(uFound - .3, 0.) / .75);
      col = mix(col, vec3(.18, .42, 1.), smoothstep(radius, radius - 1.5, r) * .22 * show);
      col += show * (segment(r, radius, 2.6) + .4 * exp(-abs(r - radius) / 7.)) * vec3(.25, .5, 1.);
      col += show * step(.3, uFound) * segment(r, radius * (1. + 1.1 * beat), 1.8) * (1. - beat) * vec3(.43, .6, 1.);
    }
    alpha *= 1. - smoothstep(.6, 1., uOut);
  } else {
    vec3 shine = studio(reflect(-v, n));
    vec2 p = vPos / 129.;
    float front = uOn * 1100. - length(vPos - vec2(0., -20.)), lit = smoothstep(0., 140., front);
    vec3 screen = wallpaper(p);
    float boot = smoothstep(.12, .4, uOn) * (1. - smoothstep(1., 1.3, uOn)), home = smoothstep(1.15, 1.6, uOn);
    screen *= mix(.35, 1., home);
    screen = mix(screen, mix(vec3(.4, .6, 1.), vec3(1.), smoothstep(80., -80., vPos.y)), art.g * boot);
    screen = mix(screen, vec3(1.), art.r * home);
    // Batería que se carga al arrancar.
    vec2 cell = abs(vPos - vec2(104., -259.)) - vec2(10., 4.);
    float level = step(vPos.x, 94. + 20. * clamp((uOn - 1.2) / .9, .1, 1.));
    screen = mix(screen, vec3(.2, .78, .35), step(max(cell.x, cell.y), 0.) * level * home);
    col = vec3(.008, .01, .014) + mix(shine, vec3(shine.r), .5) * .3;
    col = mix(col, screen + shine * .06, lit);
    float wave = front / 60.;
    if (uOn > 0.) col += exp(-wave * wave) * vec3(.3, .55, 1.) * .9;
    // Al encajar, un destello recorre el borde.
    if (uLock > 0.) col += exp(border / 5.) * exp(-uLock * 2.6) * vec3(.6, .8, 1.) * 1.6;
    col += exp(border / 3.) * uPane * vec3(.35, .5, .75);
    alpha *= smoothstep(1., .75, uPane) * (1. - .3 * uPane);
  }
  if (uLayer != 2) col += uBeam * exp(-line / 1.6) * vec3(.75, .88, 1.);

  // Isla de la cámara, siempre negra.
  vec2 pill = vec2(max(abs(vPos.x) - 20.5, 0.), vPos.y + 257.5);
  if (uLayer == 1) col = mix(col, vec3(0.), smoothstep(.6, -.6, length(pill) - 9.5));
  alpha *= uShow * fade();
  // Tope parejo entre canales, para que el azul no vire a celeste.
  outColor = vec4(col / max(1., max(col.r, max(col.g, col.b))) * alpha, alpha);
}`;

// Cuerpo de aluminio: el contorno redondeado repetido en siete perfiles, del bisel del frente al de atrás,
// más la tapa negra del frente. Por vértice: posición (3) y normal (3).
function buildBody(): Float32Array<ArrayBuffer> {
  const outline: number[][] = [];
  for (const [cx, cy, from] of [[90, -240, -90], [90, 240, 0], [-90, 240, 90], [-90, -240, 180]]) {
    for (let i = 0; i <= 12; i++) {
      const angle = ((from + i * 7.5) * Math.PI) / 180;
      outline.push([cx, cy, Math.cos(angle), Math.sin(angle)]);
    }
  }
  // Radio, profundidad y cuánto mira la normal hacia el frente.
  const profile = [[46, 15, 1], [48.6, 13.8, 0.75], [50, 10.5, 0.1], [50, -10.5, -0.1], [48.6, -13.8, -0.75], [46, -15, -1]];
  const vertex = ([cx, cy, nx, ny]: number[], [radius, z, forward]: number[]) => {
    const flat = Math.sqrt(1 - forward * forward);
    return [cx + nx * radius, cy + ny * radius, z, nx * flat, ny * flat, forward];
  };
  const out: number[] = [];
  outline.forEach((a, i) => {
    const b = outline[(i + 1) % outline.length];
    for (let k = 0; k < profile.length - 1; k++) {
      const [p, q] = [profile[k], profile[k + 1]];
      out.push(...vertex(a, p), ...vertex(a, q), ...vertex(b, q), ...vertex(a, p), ...vertex(b, q), ...vertex(b, p));
    }
    for (const z of [10.6, -15]) {
      out.push(0, 0, z, 0, 0, Math.sign(z), ...vertex(a, [46, z, Math.sign(z)]), ...vertex(b, [46, z, Math.sign(z)]));
    }
    // Aro negro entre el metal y la pantalla.
    const [outer, inner] = [[46, 15, 1], [39, 15, 1]];
    out.push(...vertex(a, outer), ...vertex(a, inner), ...vertex(b, inner), ...vertex(a, outer), ...vertex(b, inner), ...vertex(b, outer));
  });
  return new Float32Array(out);
}

// Dibujos de la pantalla en una sola textura: hora y estado en rojo, la T del arranque en verde, lo de adentro en azul.
function drawArt(canvas: HTMLCanvasElement, font: string) {
  const c = canvas.getContext("2d");
  if (!c) return;
  const scale = canvas.width / SCREEN.width;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = "source-over";
  c.fillStyle = "#000";
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.globalCompositeOperation = "lighter";
  c.setTransform(scale, 0, 0, scale, -SCREEN.x * scale, -SCREEN.y * scale);
  const box = (x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

  c.fillStyle = "#f00";
  c.textAlign = "center";
  c.font = `600 74px ${font}`;
  c.fillText("17:30", 160, 150);
  c.textAlign = "left";
  c.font = "600 14px sans-serif";
  c.fillText("17:30", 58, 47);
  [6, 8, 10, 12].forEach((h, i) => { box(226 + i * 5, 46 - h, 3, h, 1); c.fill(); });
  c.strokeStyle = "#900";
  c.lineWidth = 1;
  box(252, 35, 24, 12, 3.5);
  c.stroke();
  box(115, 562, 90, 4.5, 2.25);
  c.fill();

  c.save();
  c.translate(160, 284);
  c.scale(0.085, 0.085);
  c.translate(-1000, -1000);
  c.fillStyle = "#0f0";
  c.fill(new Path2D(OUTER + T));
  c.restore();

  const line = (color: string, width: number) => { c.strokeStyle = color; c.lineWidth = width; c.stroke(); };
  const part = (x: number, y: number, w: number, h: number, r: number) => { box(x, y, w, h, r); c.fillStyle = "#003"; c.fill(); line("#00d", 1.6); };
  part(48, 40, 224, 140, 16);
  for (const [x, y, w, h] of [[64, 74, 50, 40], [124, 74, 34, 24], [124, 106, 58, 26], [194, 74, 62, 58], [64, 124, 50, 40], [124, 142, 90, 22], [224, 142, 32, 22]]) part(x, y, w, h, 4);
  part(58, 196, 150, 318, 14);
  part(220, 196, 42, 318, 10);
  box(108, 186, 50, 10, 3);
  line("#00f", 1.6);
  for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(133, 350, 20 + i * 7, 0, Math.PI * 2); line("#00a", 1.4); }
  for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(228, 214 + i * 44); c.lineTo(254, 214 + i * 44); line("#008", 1.2); }
  part(126, 534, 68, 24, 6);
  for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(134 + i * 6.5, 540); c.lineTo(134 + i * 6.5, 552); line("#00f", 1.6); }
  // Pistas de la placa a la batería y al conector de carga.
  for (const [x, y] of [[80, 164], [96, 164], [240, 164], [250, 164]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, 196); line("#00c", 1.4); }
  for (const x of [150, 160, 170]) { c.beginPath(); c.moveTo(x, 534); c.lineTo(x + 54, 520); c.lineTo(x + 54, 514); line("#009", 1.2); }
}

// Valor en el tiempo t entre cuadros [tiempo, valor], con entrada y salida suaves.
function follow(keys: readonly (readonly [number, number])[], t: number) {
  const next = keys.findIndex(([time]) => time > t);
  if (next === 0) return keys[0][1];
  if (next < 0) return keys[keys.length - 1][1];
  const [[t0, a], [t1, b]] = [keys[next - 1], keys[next]];
  const p = (t - t0) / (t1 - t0);
  return a + (b - a) * p * p * (3 - 2 * p);
}

export default function RepairStoryPhone() {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current, svg = svgRef.current, canvas = canvasRef.current;
    const story = root?.closest<HTMLElement>(".tc-story");
    if (!root || !story || !svg || !canvas) return;
    const shaders = [[BACK_VERTEX, BACK_FRAGMENT], [BODY_VERTEX, BODY_FRAGMENT], [SCREEN_VERTEX, SCREEN_FRAGMENT]] as const;
    return stageWhenNear(root, canvas, shaders, (gl, programs) => {
      const [back, body, glass] = programs;

      const { width, height } = SCREEN;
      const shards = buildShards(width, height, IMPACT);
      const pane: number[] = [];
      for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
        pane.push((x * width) / 2, (y * height) / 2, 0, 0, 0.5, 0.5, 0.5, 99, 99, 99, 99);
      }
      const mesh = (program: WebGLProgram, data: Float32Array<ArrayBuffer>, layout: readonly (readonly [string, number])[]) => {
        const array = gl.createVertexArray(), buffer = gl.createBuffer();
        const stride = layout.reduce((sum, [, size]) => sum + size, 0);
        gl.bindVertexArray(array);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        layout.reduce((offset, [name, size]) => {
          const location = gl.getAttribLocation(program, name);
          // El centro del pedazo viene en los datos, pero este shader no lo usa.
          if (location >= 0) {
            gl.enableVertexAttribArray(location);
            gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, offset * 4);
          }
          return offset + size;
        }, 0);
        return { array, buffer, count: data.length / stride };
      };
      const shardLayout = [["aPos", 2], ["aCenter", 2], ["aSeed", 3], ["aEdge", 4]] as const;
      const meshes = {
        back: mesh(back, new Float32Array([-1, -1, 3, -1, -1, 3]), [["aPos", 2]]),
        body: mesh(body, buildBody(), [["aPos", 3], ["aNormal", 3]]),
        glass: mesh(glass, new Float32Array([...shards, ...pane]), shardLayout),
      };
      const shardCount = shards.length / SHARD_STRIDE;

      const art = document.createElement("canvas");
      art.width = width * 2;
      art.height = height * 2;
      const texture = gl.createTexture();
      const paint = () => {
        drawArt(art, getComputedStyle(svg.querySelector("text") ?? svg).fontFamily);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art);
        gl.generateMipmap(gl.TEXTURE_2D);
      };
      paint();
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      let alive = true;
      // La hora usa la fuente del sitio: se vuelve a dibujar cuando termina de cargar.
      void document.fonts.ready.then(() => { if (alive) paint(); });

      const locations = new Map(programs.map((program) => [program, new Map<string, WebGLUniformLocation | null>()]));
      const at = (program: WebGLProgram, name: string) => {
        const known = locations.get(program)!;
        if (!known.has(name)) known.set(name, gl.getUniformLocation(program, name));
        return known.get(name)!;
      };

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(glass);
      gl.uniform2f(at(glass, "uImpact"), ...IMPACT);

      const resize = () => {
        const box = canvas.getBoundingClientRect(), phone = svg.getBoundingClientRect();
        if (!phone.width) return;
        const ratio = Math.min(devicePixelRatio, 2);
        canvas.width = Math.round(box.width * ratio);
        canvas.height = Math.round(box.height * ratio);
        gl.viewport(0, 0, canvas.width, canvas.height);
        const unit = 320 / phone.width;
        for (const program of programs) {
          gl.useProgram(program);
          gl.uniform2f(at(program, "uSize"), canvas.width, canvas.height);
          gl.uniform2f(at(program, "uView"), box.width * unit, box.height * unit);
        }
      };

      let start = 0, clock = 0;
      const tilt = { x: 0, y: 0, toX: 0, toY: 0 };
      const draw = (delta: number) => {
        const now = performance.now();
        // Reloj real y no suma de cuadros: así va a la par de los pasos, que corren en CSS.
        if (!start) start = Number(story.dataset.animAt ?? 0);
        const t = start ? (now - start) / 1000 : 0;
        clock += delta;
        tilt.x += (tilt.toX - tilt.x) * 0.06;
        tilt.y += (tilt.toY - tilt.y) * 0.06;
        const calm = follow([[5.4, 0], [7, 1]], t);
        const yaw = follow([[0, -1.1], [1.3, -0.3], [2.3, 0.2], [LIFT, 0.12], [LOCK, -0.08], [6, -0.22]], t)
          + (Math.sin(clock * 0.6) * 0.14 + tilt.x) * calm;
        const pitch = follow([[0, 0.25], [1.3, 0.04], [2.3, -0.05], [LOCK, 0.08], [6, 0.03]], t) + (Math.sin(clock * 0.45) * 0.04 + tilt.y) * calm;
        const settle = follow([[LOCK - 0.05, 0], [LOCK + 0.08, 1], [LOCK + 0.5, 0]], t);
        const move = [
          follow([[0, -190], [1.3, 0]], t),
          follow([[0, 90], [1.3, 0]], t) + Math.sin(clock * 0.9) * 4,
          follow([[0, -520], [1.3, 0], [LIFT, 0], [3.9, -50], [LOCK, 0]], t) - settle * 26,
        ];
        const values: Record<string, number> = {
          uTime: clock,
          uShow: follow([[0, 0], [0.55, 1]], t),
          uScan: follow([[SCAN, 330], [SCAN + 1, -330]], t),
          uBeam: follow([[SCAN, 0], [SCAN + 0.1, 1], [SCAN + 0.9, 1], [SCAN + 1, 0]], t),
          uGlow: follow([[0, 0], [1, 0.12], [POWER, 0.12], [POWER + 0.8, 0.62]], t),
          uFound: Math.max(0, t - FOUND),
          uOut: follow([[LIFT, 0], [LIFT + 0.85, 1]], t),
          uPane: follow([[3.75, 1], [LOCK, 0]], t),
          uLock: Math.max(0, t - LOCK),
          uOn: Math.max(0, t - POWER),
        };
        const turn = rotation(yaw, pitch);
        const bind = (program: WebGLProgram, { array }: { array: WebGLVertexArrayObject }) => {
          gl.useProgram(program);
          gl.bindVertexArray(array);
          for (const name in values) gl.uniform1f(at(program, name), values[name]);
          gl.uniformMatrix3fv(at(program, "uTurn"), false, turn);
          gl.uniform3f(at(program, "uMove"), move[0], move[1], move[2]);
        };

        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.disable(gl.DEPTH_TEST);
        bind(back, meshes.back);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.enable(gl.DEPTH_TEST);
        bind(body, meshes.body);
        gl.drawArrays(gl.TRIANGLES, 0, meshes.body.count);
        bind(glass, meshes.glass);
        const layer = (id: number, first: number, count: number) => {
          gl.uniform1i(at(glass, "uLayer"), id);
          gl.drawArrays(gl.TRIANGLES, first, count);
        };
        if (t > LIFT && t < LOCK) layer(2, shardCount, 6);
        if (t < LIFT + 0.85) layer(0, 0, shardCount);
        if (t > 3.75) layer(1, shardCount, 6);
      };

      const stop = runWhileVisible(root, draw);
      const resizer = new ResizeObserver(resize);
      resizer.observe(canvas);
      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const box = svg.getBoundingClientRect();
        const reach = (value: number) => Math.max(-1, Math.min(1, value));
        tilt.toX = reach((event.clientX - box.left - box.width / 2) / 600) * 0.4;
        tilt.toY = reach((event.clientY - box.top - box.height / 2) / 500) * -0.18;
      };
      const onLost = () => { alive = false; stop(); resizer.disconnect(); delete root.dataset.gl; };
      root.dataset.gl = "on";
      addEventListener("pointermove", onMove, { passive: true });
      canvas.addEventListener("webglcontextlost", onLost);
      return () => {
        onLost();
        removeEventListener("pointermove", onMove);
        canvas.removeEventListener("webglcontextlost", onLost);
        gl.deleteTexture(texture);
        for (const { array, buffer } of Object.values(meshes)) { gl.deleteVertexArray(array); gl.deleteBuffer(buffer); }
        programs.forEach((program) => gl.deleteProgram(program));
      };
    });
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="tc-gl relative mx-auto w-full max-w-[300px] lg:max-w-[380px]">
      <svg ref={svgRef} viewBox="0 0 320 600" className="mx-auto block w-[76%] overflow-visible">
        <defs>
          <linearGradient id="tc-ps-metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5f656d" />
            <stop offset="0.05" stopColor="#eef1f4" />
            <stop offset="0.13" stopColor="#9aa1aa" />
            <stop offset="0.5" stopColor="#cfd4da" />
            <stop offset="0.87" stopColor="#9aa1aa" />
            <stop offset="0.95" stopColor="#f6f8fa" />
            <stop offset="1" stopColor="#5f656d" />
          </linearGradient>
          <radialGradient id="tc-ps-wall" cx="0.5" cy="0.18" r="0.95">
            <stop offset="0" stopColor="#2f6bff" />
            <stop offset="0.38" stopColor="#0f2a7a" />
            <stop offset="0.75" stopColor="#050b22" />
            <stop offset="1" stopColor="#020309" />
          </radialGradient>
        </defs>
        <rect x="20" y="10" width="280" height="580" rx="50" fill="url(#tc-ps-metal)" />
        <rect x="24" y="14" width="272" height="572" rx="46" fill="#030304" />
        <rect {...SCREEN} fill="url(#tc-ps-wall)" />
        <text className="font-display" x="160" y="148" textAnchor="middle" fontSize="70" fontWeight="600" fill="#ffffff">17:30</text>
        <rect x="115" y="562" width="90" height="4.5" rx="2.25" fill="#ffffff" fillOpacity="0.7" />
        <rect x="130" y="33" width="60" height="19" rx="9.5" fill="#000000" />
      </svg>
      <canvas ref={canvasRef} className="pointer-events-none absolute left-1/2 top-[-22%] h-[144%] w-screen max-w-[820px] -translate-x-1/2" />

      {/* Aviso de WhatsApp: tarjeta HTML para que el texto se lea grande y nítido. */}
      <div className="tc-ps-note absolute inset-x-0 top-[33%] flex items-start gap-3 rounded-[22px] bg-tc-paper/95 p-3.5 text-base leading-snug text-tc-charcoal shadow-[0_20px_44px_-14px_rgba(0,0,0,0.85)] ring-1 ring-black/5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-tc-paper">
          <BsWhatsapp className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <strong className="font-semibold">Team Celular</strong>
            <span className="text-tc-smoke">ahora</span>
          </span>
          <span className="block">Tu celular está listo para retirar.</span>
        </span>
      </div>
    </div>
  );
}
