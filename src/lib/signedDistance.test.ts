import { test } from "node:test";
import assert from "node:assert/strict";
import { signedDistance } from "./signedDistance.ts";

test("la distancia al borde de un círculo suavizado tiene error menor a un píxel", () => {
  const [width, height, cx, cy, radius] = [90, 70, 41.3, 33.8, 22.5];
  const exact = (i: number) => Math.hypot((i % width) - cx, Math.floor(i / width) - cy) - radius;
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) rgba[i * 4 + 3] = 255 * Math.min(1, Math.max(0, 0.5 - exact(i)));
  signedDistance(rgba, width, height).forEach((value, i) => {
    assert.ok(Math.abs(value - exact(i)) < 0.8, `píxel ${i}: ${value} y ${exact(i)}`);
  });
});
