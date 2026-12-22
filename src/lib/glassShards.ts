// Parte un rectángulo centrado en (0,0) como se raja un vidrio: radios desde el golpe y anillos que los cortan.
// Devuelve triángulos sueltos listos para WebGL. Por vértice:
// posición (2), centro del pedazo (2), azar del pedazo (3) y distancia a cada borde del pedazo (4).
export const SHARD_STRIDE = 11;

const SPOKES = 22;
const NO_EDGE = 1e4;

type Point = readonly [number, number];

export function buildShards(width: number, height: number, impact: Point, random: () => number = Math.random): Float32Array<ArrayBuffer> {
  const [ix, iy] = impact;
  const reach = Math.hypot(width / 2 + Math.abs(ix), height / 2 + Math.abs(iy));
  const radii = [26];
  // El último anillo queda afuera del rectángulo aun con el desvío al azar y el lado recto del pedazo.
  while (radii[radii.length - 1] < reach * 1.35) radii.push(radii[radii.length - 1] * 1.5);

  const step = (Math.PI * 2) / SPOKES;
  const angles = Array.from({ length: SPOKES }, (_, s) => (s + (random() - 0.5) * 0.6) * step);
  const rings = radii.map((radius) => angles.map((angle): Point => {
    const r = radius * (0.86 + random() * 0.28);
    const a = angle + (random() - 0.5) * step * 0.25;
    return [ix + Math.cos(a) * r, iy + Math.sin(a) * r];
  }));

  const out: number[] = [];
  const add = (shard: readonly Point[]) => {
    const outside = shard.every(([x]) => x < -width / 2) || shard.every(([x]) => x > width / 2)
      || shard.every(([, y]) => y < -height / 2) || shard.every(([, y]) => y > height / 2);
    if (outside) return;
    const cx = shard.reduce((sum, [x]) => sum + x, 0) / shard.length;
    const cy = shard.reduce((sum, [, y]) => sum + y, 0) / shard.length;
    const seed = [random(), random(), random()];
    const vertices = shard.map(([x, y]) => {
      const edges = [NO_EDGE, NO_EDGE, NO_EDGE, NO_EDGE];
      shard.forEach(([ax, ay], i) => {
        const [bx, by] = shard[(i + 1) % shard.length];
        edges[i] = Math.abs((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / Math.hypot(bx - ax, by - ay);
      });
      return [x, y, cx, cy, ...seed, ...edges];
    });
    for (let i = 1; i < vertices.length - 1; i++) out.push(...vertices[0], ...vertices[i], ...vertices[i + 1]);
  };

  for (let s = 0; s < SPOKES; s++) {
    const next = (s + 1) % SPOKES;
    add([impact, rings[0][s], rings[0][next]]);
    for (let k = 1; k < rings.length; k++) {
      const [a, b, c, d] = [rings[k - 1][s], rings[k][s], rings[k][next], rings[k - 1][next]];
      const cut = random();
      if (cut < 0.3) add([a, b, c, d]);
      else if (cut < 0.65) { add([a, b, c]); add([a, c, d]); }
      else { add([a, b, d]); add([b, c, d]); }
    }
  }
  return new Float32Array(out);
}
