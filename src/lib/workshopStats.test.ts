import test from "node:test";
import assert from "node:assert/strict";
import { DELIVERY_TIMES, deliveryTimesText } from "./workshopStats";

test("los plazos publicados son el redondeo de lo medido en Fixbee", () => {
  for (const measured of [[67, 82, 89], [65, 79, 88]]) {
    assert.deepEqual(DELIVERY_TIMES.map(({ outOfTen }) => outOfTen), measured.map((value) => Math.round(value / 10)));
  }
  assert.match(deliveryTimesText("screen"), /pantalla.*7 de cada 10 el mismo día.*8 de cada 10.*9 de cada 10/);
});
