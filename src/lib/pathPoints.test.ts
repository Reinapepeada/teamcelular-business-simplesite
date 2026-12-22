import assert from "node:assert/strict";
import { test } from "node:test";
import { OUTER } from "../components/brand/isotipoPaths";
import { pathPoints } from "./pathPoints";

test("reparte los puntos por igual en líneas y curvas, y cierra la vuelta", () => {
  const square = pathPoints("M0,0h10v10h-10", 1);
  assert.equal(square.length, 40);
  assert.deepEqual(square[15], [10, 5]);
  assert.deepEqual(square[35], [0, 5]);

  // Círculo de radio 10 hecho con c y s, con números pegados como en el isotipo.
  const circle = pathPoints("M10,0c0,5.523-4.477,10-10,10s-10-4.477-10-10,4.477-10,10-10,10,4.477,10,10", 1);
  assert.equal(circle.length, 63);
  for (const [x, y] of circle) assert.ok(Math.abs(Math.hypot(x, y) - 10) < 0.05);
});

test("recorre el contorno del isotipo sin saltos y rechaza comandos que no conoce", () => {
  const points = pathPoints(OUTER.split("Z")[0], 4);
  assert.ok(points.length > 2000);
  points.forEach(([x, y], i) => {
    const [px, py] = points.at(i - 1)!;
    assert.ok(Math.hypot(x - px, y - py) < 4.01, `salto en el punto ${i}`);
    assert.ok(x > 200 && x < 1800 && y > 40 && y < 1960);
  });
  assert.throws(() => pathPoints("M0,0q1,1,2,2", 1));
});
