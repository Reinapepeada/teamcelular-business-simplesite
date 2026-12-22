"use client";

import { useEffect, useRef } from "react";
import { SHARD_STRIDE, buildShards } from "@/lib/glassShards";

// Cierre de la home: la pantalla rota de un celular se vuelve a armar sola. Los pedazos flotan, vuelan a su
// lugar, la última grieta se cierra detrás del botón y desde ahí una onda azul sella el vidrio y lo enciende.
// Un toque en el vidrio lo vuelve a rajar y se repara. El texto va en HTML encima y no se mueve.
// Sin JS, sin WebGL o con movimiento reducido queda la pantalla encendida y quieta (tc-gs en globals.css).

const HEAL_ENTRY = 2.7;
const HEAL_TAP = 1.55;

const VERTEX = `
attribute vec2 aPos; attribute vec2 aCenter; attribute vec3 aSeed; attribute vec4 aEdge;
uniform vec2 uCanvas, uOffset, uHalf, uImpact;
uniform float uTime, uT, uTap;
varying vec2 vPos, vScreen; varying vec3 vNormal, vWorld, vSeed; varying vec4 vEdge;
const float D = 1500.;
void main() {
  vec2 away = aCenter - uImpact;
  float dist = length(away);
  float far = clamp(dist / length(uHalf), 0., 1.);
  // Armado: primero los de afuera, al final los que rodean el botón.
  float p = clamp((uT - .1 - (1. - far) * .85 - aSeed.x * .35) / 1.4, 0., 1.);
  float entry = 1. - p * p * p * (p * (p * 6. - 15.) + 10.);
  float back = clamp((uT - .45 - aSeed.x * .15) / .9, 0., 1.);
  float tap = .3 * exp(-dist / 240.) * smoothstep(0., .14, uT - dist / 3500.) * (1. - back * back * (3. - 2. * back));
  float s = mix(entry, tap, uTap);

  vec3 axis = normalize(aSeed.zxy * 2. - 1. + vec3(.01, .02, .03));
  float angle = s * (1.2 + aSeed.y * 3.4) + s * .35 * sin(uTime * .5 + aSeed.x * 6.3);
  float c = cos(angle), n = sin(angle);
  vec3 q = vec3(aPos - aCenter, 0.);
  q = q * c + cross(axis, q) * n + axis * dot(axis, q) * (1. - c);
  vec3 normal = vec3(0., 0., c) + cross(axis, vec3(0., 0., 1.)) * n + axis * axis.z * (1. - c);

  vec3 world = vec3(aCenter, 0.) + q;
  world.xy += away / max(dist, 1.) * s * (120. + aSeed.y * 420.) + (aSeed.zx - .5) * s * 420.;
  world.y += s * 26. * sin(uTime * .6 + aSeed.y * 6.3);
  world.z += s * mix((aSeed.z - .42) * 1700., aSeed.z * 900., uTap);

  float w = max((D - world.z) / D, .2);
  vPos = aPos; vEdge = aEdge; vSeed = aSeed; vNormal = normal; vWorld = world; vScreen = world.xy / w;
  gl_Position = vec4((world.xy + uOffset * w) * vec2(2., -2.) / uCanvas, -world.z / 2500. * w, w);
}`;

const FRAGMENT = `
precision highp float;
uniform vec2 uHalf, uImpact, uPointer, uText, uTextHalf;
uniform float uRadius, uTime, uT, uTap, uHeal;
varying vec2 vPos, vScreen; varying vec3 vNormal, vWorld, vSeed; varying vec4 vEdge;

// Fondo de la pantalla: cortinas de luz azul que se mueven despacio, más vivas hacia los bordes.
vec3 wallpaper(vec2 pos, float rim) {
  vec2 p = pos / min(uHalf.x, uHalf.y);
  float t = uTime * .22;
  float a = sin(p.x * 1.25 + t + 1.7 * sin(p.y * 1.5 - t * .8));
  float b = sin(p.y * 2.1 - p.x * .9 + t * 1.1 + 1.4 * sin(p.x * 1.2 + t * .6));
  float veil = smoothstep(-.7, 1., a);
  float glow = pow(max(a * .55 + b * .45, 0.), 3.);
  vec3 col = mix(vec3(.008, .014, .04), vec3(.05, .15, .44), veil * (.75 + .25 * rim));
  col += vec3(.18, .42, 1.) * glow * (.3 + .5 * rim);
  col += vec3(.55, .74, 1.) * pow(glow, 4.) * rim * .5;
  vec2 light = (pos - uPointer) / 260.;
  return col + vec3(.12, .26, .6) * exp(-dot(light, light)) * .45;
}

void main() {
  vec2 corner = abs(vPos) - uHalf + uRadius;
  float border = length(max(corner, 0.)) + min(max(corner.x, corner.y), 0.) - uRadius;
  float alpha = 1. - smoothstep(-1., .3, border);
  if (alpha < .01) discard;

  float edge = min(min(vEdge.x, vEdge.y), min(vEdge.z, vEdge.w));
  float dist = length(vPos - uImpact);
  float front = (uT - uHeal) * 1150. - dist;
  float healed = smoothstep(0., 150., front);
  // En un toque la pantalla sigue encendida salvo donde llegó la rajadura.
  float cracked = mix(1., smoothstep(0., 40., uT * 3500. - dist) * exp(-dist / 330.), uTap) * (1. - healed);
  float wave = exp(-front * front / 6400.);
  // 0 sobre el texto y su margen, 1 lejos de él.
  float rim = smoothstep(14., 130., length(max(abs(vScreen - uText) - uTextHalf, 0.)));

  // Vidrio negro bajo dos luces de estudio, una fría y una azul: cada pedazo destella según cómo gira.
  vec3 n = normalize(gl_FrontFacing ? vNormal : -vNormal);
  if (n.z < 0.) n = -n;
  n = normalize(n + vec3((vSeed.xy - .5) * .22 * cracked, 0.));
  vec3 v = normalize(vec3(0., 0., 1500.) - vWorld);
  vec3 r = reflect(-v, n);
  float key = smoothstep(.2, 0., abs(r.x * .8 + r.y * .55 - .34));
  float blue = smoothstep(.42, 0., abs(r.x * .7 - r.y * .6 + .55));
  float fresnel = pow(1. - max(dot(n, v), 0.), 3.);
  vec3 glass = vec3(.022, .026, .036) + key * vec3(.42, .52, .7) + blue * vec3(.1, .27, .82) + fresnel * vec3(.2, .34, .7);
  float line = 1. - smoothstep(.4, 2., edge);
  glass += line * (vec3(.2, .24, .3) + key * .5 + blue * vec3(.1, .25, .6));

  vec3 lit = wallpaper(vPos, rim);
  vec3 col = mix(lit, glass, mix(cracked, cracked * .55, uTap));
  col += line * cracked * uTap * .35;

  // La corriente se junta en las grietas que rodean el botón y después corre hacia afuera.
  float charge = smoothstep(uHeal - .75, uHeal, uT) * exp(-dist / 170.) * (1. - healed);
  float seam = 1. - smoothstep(.3, 1.8, edge) + .4 * exp(-edge / 11.);
  col += seam * (charge + wave * mix(1., exp(-dist / 420.), uTap)) * vec3(.5, .72, 1.) * 1.25;
  col += wave * vec3(.1, .26, .8) * mix(.35, .12 * exp(-dist / 420.), uTap);

  // Detrás del texto todo baja de brillo: el blanco se lee siempre.
  // Se escala entero, no canal por canal, para que el azul no vire a verde.
  vec3 calm = col * mix(.95, .42, cracked);
  calm /= max(1., max(calm.r / .2, max(calm.g / .25, calm.b / .4)));
  col = mix(calm, col, rim);
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 200.;
  gl_FragColor = vec4(clamp(col, 0., 1.) * alpha, alpha);
}`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export default function GlassScreen({ children }: { readonly children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current, screen = screenRef.current, text = textRef.current, canvas = canvasRef.current;
    if (!root || !screen || !text || !canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Sin placa de video la animación iría a saltos: ahí queda la versión quieta.
    const gl = canvas.getContext("webgl", { antialias: true, failIfMajorPerformanceCaveat: true });
    const program = gl && createProgram(gl);
    if (!gl || !program) return;

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      canvas: uniform("uCanvas"), offset: uniform("uOffset"), half: uniform("uHalf"), impact: uniform("uImpact"),
      pointer: uniform("uPointer"), text: uniform("uText"), textHalf: uniform("uTextHalf"), radius: uniform("uRadius"), time: uniform("uTime"), t: uniform("uT"),
      tap: uniform("uTap"), heal: uniform("uHeal"),
    };
    const buffer = gl.createBuffer();
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    [["aPos", 2, 0], ["aCenter", 2, 2], ["aSeed", 3, 4], ["aEdge", 4, 7]].forEach(([name, size, offset]) => {
      const location = gl.getAttribLocation(program, name as string);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size as number, gl.FLOAT, false, SHARD_STRIDE * 4, (offset as number) * 4);
    });
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let frame = 0, count = 0, clock = 0, t = 0, last = 0;
    let playing = false, tapped = false;
    let width = 0, height = 0;
    let impact: [number, number] = [0, 0];
    const pointer = { x: 0, y: -9999, toX: 0, toY: -9999 };

    const crack = () => {
      const data = buildShards(width, height, impact);
      count = data.length / SHARD_STRIDE;
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.uniform2f(u.impact, ...impact);
      gl.uniform1f(u.tap, tapped ? 1 : 0);
      gl.uniform1f(u.heal, tapped ? HEAL_TAP : HEAL_ENTRY);
    };

    const resize = () => {
      const area = root.getBoundingClientRect(), box = screen.getBoundingClientRect();
      if (!box.width) return;
      const ratio = Math.min(devicePixelRatio, box.width < 700 ? 2 : 1.5);
      canvas.width = Math.round(area.width * ratio);
      canvas.height = Math.round(area.height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      width = box.width;
      height = box.height;
      gl.uniform2f(u.canvas, area.width, area.height);
      gl.uniform2f(u.offset, box.left + width / 2 - area.left - area.width / 2, box.top + height / 2 - area.top - area.height / 2);
      gl.uniform2f(u.half, width / 2, height / 2);
      gl.uniform1f(u.radius, parseFloat(getComputedStyle(screen).borderTopLeftRadius));
      const words = text.getBoundingClientRect();
      gl.uniform2f(u.text, words.left + words.width / 2 - box.left - width / 2, words.top + words.height / 2 - box.top - height / 2);
      gl.uniform2f(u.textHalf, words.width / 2, words.height / 2);
      if (!tapped) {
        const button = root.querySelector("a")?.getBoundingClientRect();
        if (button) impact = [button.left + button.width / 2 - box.left - width / 2, button.top + button.height / 2 - box.top - height / 2];
      }
      crack();
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock += delta;
      if (playing) t += delta;
      pointer.x += (pointer.toX - pointer.x) * 0.08;
      pointer.y += (pointer.toY - pointer.y) * 0.08;
      gl.uniform1f(u.time, clock);
      gl.uniform1f(u.t, t);
      gl.uniform2f(u.pointer, pointer.x, pointer.y);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, count);
    };

    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.35) playing = true;
      if (!entry.isIntersecting) stop();
      else if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); }
    }, { threshold: [0, 0.35] });
    const resizer = new ResizeObserver(resize);

    const locate = (event: MouseEvent): [number, number] => {
      const box = screen.getBoundingClientRect();
      return [event.clientX - box.left - width / 2, event.clientY - box.top - height / 2];
    };
    const onMove = (event: PointerEvent) => { [pointer.toX, pointer.toY] = locate(event); };
    const onClick = (event: MouseEvent) => {
      const ready = t > (tapped ? HEAL_TAP : HEAL_ENTRY) + 1;
      if (!ready || (event.target as Element).closest("a, button") || getSelection()?.toString()) return;
      const [x, y] = locate(event);
      if (Math.abs(x) > width / 2 || Math.abs(y) > height / 2) return;
      impact = [x, y];
      tapped = true;
      t = 0;
      crack();
    };
    const onLost = () => { stop(); observer.disconnect(); resizer.disconnect(); delete root.dataset.glass; };

    root.dataset.glass = "on";
    resizer.observe(root);
    resizer.observe(screen);
    observer.observe(screen);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("click", onClick);
    canvas.addEventListener("webglcontextlost", onLost);
    return () => {
      onLost();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("click", onClick);
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div ref={rootRef} className="tc-gs relative overflow-clip px-4 py-20 sm:px-6 lg:py-28">
      <div className="tc-gs-frame relative mx-auto max-w-[1152px]">
        <div ref={screenRef} className="tc-gs-screen flex min-h-[600px] items-center justify-center px-6 py-20 text-center sm:px-16 lg:min-h-[560px]">
          <div ref={textRef} className="relative z-[2]">{children}</div>
        </div>
      </div>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 z-[1] h-full w-full" />
    </div>
  );
}
