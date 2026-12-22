import { test } from "node:test";
import assert from "node:assert/strict";
import { SHARD_STRIDE, buildShards } from "./glassShards.ts";

// Azar repetible: el mismo dibujo en cada corrida.
function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

for (const [name, width, height, impact] of [
  ["compu", 1132, 560, [0, 120]],
  ["celular", 338, 600, [0, 180]],
  ["golpe en una esquina", 1132, 560, [-560, -270]],
] as const) {
  test(`los pedazos cubren toda la pantalla una sola vez: ${name}`, () => {
    const data = buildShards(width, height, impact, seeded(7));
    const size = SHARD_STRIDE * 3;
    assert.equal(data.length % size, 0);
    assert.ok(data.every(Number.isFinite));
    for (let x = -width / 2 + 3.3; x < width / 2; x += 17) {
      for (let y = -height / 2 + 3.7; y < height / 2; y += 17) {
        let hits = 0;
        for (let i = 0; i < data.length; i += size) {
          const p = [0, 1, 2].map((v) => [data[i + v * SHARD_STRIDE], data[i + v * SHARD_STRIDE + 1]]);
          const sides = p.map(([ax, ay], j) => {
            const [bx, by] = p[(j + 1) % 3];
            return Math.sign((bx - ax) * (y - ay) - (by - ay) * (x - ax));
          });
          if (sides.every((side) => side === sides[0])) hits++;
        }
        assert.equal(hits, 1, `punto ${x},${y}`);
      }
    }
  });
}
