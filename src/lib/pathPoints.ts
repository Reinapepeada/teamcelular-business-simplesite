// Puntos separados por igual a lo largo de un trazo SVG cerrado. Hace lo mismo que getPointAtLength, que
// recalcula el largo en cada llamada y con miles de puntos traba la página.
// shortcut: solo entiende M, h, v, l, c y s, los comandos del isotipo; sumar los que falten si cambia el dibujo.
export function pathPoints(path: string, step: number): [number, number][] {
  const line: [number, number][] = [];
  let x = 0, y = 0, cx = 0, cy = 0;
  const to = (nx: number, ny: number) => { x = cx = nx; y = cy = ny; line.push([x, y]); };
  const curve = (x1: number, y1: number, x2: number, y2: number, x3: number, y3: number) => {
    const [x0, y0] = [x, y];
    for (let i = 1; i <= 24; i++) {
      const t = i / 24, u = 1 - t, a = u ** 3, b = 3 * u * u * t, c = 3 * u * t * t, d = t ** 3;
      to(a * x0 + b * x1 + c * x2 + d * x3, a * y0 + b * y1 + c * y2 + d * y3);
    }
    [cx, cy] = [x2, y2];
  };
  for (const [, command, rest] of path.matchAll(/([a-z])([^a-z]*)/gi)) {
    const n = (rest.match(/-?\d*\.\d+|-?\d+/g) ?? []).map(Number);
    const size = { M: 2, h: 1, v: 1, l: 2, c: 6, s: 4 }[command];
    if (!size) throw new Error(`Comando sin soporte en el trazo: ${command}`);
    for (let i = 0; i < n.length; i += size) {
      const [a, b, c, d, e, f] = n.slice(i, i + size);
      if (command === "M") to(a, b);
      else if (command === "h") to(x + a, y);
      else if (command === "v") to(x, y + a);
      else if (command === "l") to(x + a, y + b);
      else if (command === "c") curve(x + a, y + b, x + c, y + d, x + e, y + f);
      else curve(2 * x - cx, 2 * y - cy, x + a, y + b, x + c, y + d);
    }
  }
  line.push(line[0]);

  const lengths = line.slice(1).map(([px, py], i) => Math.hypot(px - line[i][0], py - line[i][1]));
  const total = lengths.reduce((sum, length) => sum + length, 0), count = Math.ceil(total / step);
  const points: [number, number][] = [];
  for (let i = 0, walked = 0, segment = 0; i < count; i++) {
    const at = (i / count) * total;
    while (walked + lengths[segment] < at) walked += lengths[segment++];
    const t = lengths[segment] ? (at - walked) / lengths[segment] : 0;
    const [from, end] = [line[segment], line[segment + 1]];
    points.push([from[0] + (end[0] - from[0]) * t, from[1] + (end[1] - from[1]) * t]);
  }
  return points;
}
