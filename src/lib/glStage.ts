// Lo común de las animaciones WebGL de la home: GlassScreen, AnimatedIsotipo y RepairStoryPhone.

type GL = WebGLRenderingContext | WebGL2RenderingContext;

export function createProgram(gl: GL, vertex: string, fragment: string): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

// Contexto WebGL 2, o null si el usuario pidió menos movimiento o no hay placa de video: ahí queda la versión quieta.
export function motionContext(canvas: HTMLCanvasElement): WebGL2RenderingContext | null {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  return canvas.getContext("webgl2", { antialias: true, failIfMajorPerformanceCaveat: true });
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
