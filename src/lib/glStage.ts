// Lo común de las animaciones WebGL de la home: GlassScreen, AnimatedIsotipo y RepairStoryPhone.

type Shaders = readonly (readonly [vertex: string, fragment: string])[];
type Setup = (gl: WebGL2RenderingContext, programs: WebGLProgram[]) => (() => void) | void;

function createProgram(gl: WebGL2RenderingContext, [vertex, fragment]: Shaders[number]): WebGLProgram {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return program;
}

// Prepara la animación recién cuando falta menos de una pantalla para verla, así no frena la carga de la página.
// Los shaders se compilan en segundo plano: se pregunta cada tanto si terminaron, porque pedir el resultado
// antes bloquea la página. Con menos movimiento o sin placa de video no hace nada y queda la versión quieta.
export function stageWhenNear(el: Element, canvas: HTMLCanvasElement, shaders: Shaders, setup: Setup): () => void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  let timer = 0, cleanup: ReturnType<Setup>;
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    const gl = canvas.getContext("webgl2", { antialias: true, failIfMajorPerformanceCaveat: true });
    if (!gl) return;
    const programs = shaders.map((pair) => createProgram(gl, pair));
    const parallel = gl.getExtension("KHR_parallel_shader_compile");
    const check = () => {
      if (parallel && !programs.every((program) => gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))) {
        timer = window.setTimeout(check, 40);
        return;
      }
      if (programs.every((program) => gl.getProgramParameter(program, gl.LINK_STATUS))) cleanup = setup(gl, programs);
    };
    // Un respiro entre crear los shaders y usarlos.
    timer = window.setTimeout(check, 40);
  }, { rootMargin: "100% 0px" });
  observer.observe(el);
  return () => { observer.disconnect(); clearTimeout(timer); cleanup?.(); };
}

// Dibuja solo mientras el elemento está en pantalla. onRatio avisa cuánto se ve (0 o desde 0,35).
export function runWhileVisible(el: Element, draw: (delta: number) => void, onRatio?: (ratio: number) => void): () => void {
  let frame = 0, last = 0;
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    draw(Math.min(Math.max(now - last, 0) / 1000, 0.05));
    last = now;
  };
  const stop = () => { cancelAnimationFrame(frame); frame = 0; };
  const observer = new IntersectionObserver(([entry]) => {
    onRatio?.(entry.intersectionRatio);
    if (!entry.isIntersecting) stop();
    else if (!frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
  }, { threshold: [0, 0.35] });
  observer.observe(el);
  return () => { stop(); observer.disconnect(); };
}

// Giro del objeto como matriz 3x3 por columnas: primero yaw (eje Y) y después pitch (eje X).
export function rotation(yaw: number, pitch: number): Float32Array {
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  return new Float32Array([cy, sy * sp, -sy * cp, 0, cp, sp, sy, -cy * sp, cy * cp]);
}
