const FAR = 1e20;

// Transformada de distancia exacta en una dimensión (Felzenszwalb y Huttenlocher).
function transform(grid: Float64Array, offset: number, stride: number, length: number, f: Float64Array, v: Int32Array, z: Float64Array) {
  for (let q = 0; q < length; q++) f[q] = grid[offset + q * stride];
  let k = 0;
  v[0] = 0;
  z[0] = -FAR;
  z[1] = FAR;
  for (let q = 1; q < length; q++) {
    let s: number;
    do {
      const r = v[k];
      s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2;
    } while (s <= z[k] && --k > -1);
    v[++k] = q;
    z[k] = s;
    z[k + 1] = FAR;
  }
  for (let q = 0, i = 0; q < length; q++) {
    while (z[i + 1] < q) i++;
    grid[offset + q * stride] = f[v[i]] + (q - v[i]) ** 2;
  }
}

// Distancia de cada píxel al borde de la figura dibujada: negativa adentro, positiva afuera.
// Usa el suavizado del borde para ubicarlo con precisión menor a un píxel.
export function signedDistance(rgba: Uint8ClampedArray, width: number, height: number): Float32Array<ArrayBuffer> {
  const size = Math.max(width, height);
  const [f, v, z] = [new Float64Array(size), new Int32Array(size), new Float64Array(size + 1)];
  const outer = new Float64Array(width * height), inner = new Float64Array(width * height);
  for (let i = 0; i < outer.length; i++) {
    const alpha = rgba[i * 4 + 3] / 255;
    outer[i] = alpha === 0 ? FAR : Math.max(0, 0.5 - alpha) ** 2;
    inner[i] = alpha === 1 ? FAR : Math.max(0, alpha - 0.5) ** 2;
  }
  for (const grid of [outer, inner]) {
    for (let x = 0; x < width; x++) transform(grid, x, width, height, f, v, z);
    for (let y = 0; y < height; y++) transform(grid, y * width, 1, width, f, v, z);
  }
  return Float32Array.from(outer, (value, i) => Math.sqrt(value) - Math.sqrt(inner[i]));
}
