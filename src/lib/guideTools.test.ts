import assert from "node:assert/strict";
import test from "node:test";
import { estimatedCycles, powerBankCharges, supportStatus, wattHours } from "./guideTools.ts";

test("mAh a Wh con la tensión nominal de la celda", () => {
  assert.equal(wattHours(10000), 37);
  assert.equal(wattHours(20000), 74);
  assert.ok(wattHours(27000) < 100 && wattHours(30000) > 100);
});

test("un power bank rinde menos cargas que la división directa de mAh", () => {
  const { low, high } = powerBankCharges(10000, 5000);
  assert.deepEqual({ low, high }, { low: 1.2, high: 1.3 });
  assert.ok(high < 10000 / 5000);
});

test("ciclos: dos días al 50 % suman un ciclo", () => {
  assert.equal(estimatedCycles(1, 50), 183);
  assert.equal(estimatedCycles(2, 100), 730);
});

test("el estado del soporte mira el mes, no solo el año", () => {
  // Galaxy S22: parches hasta febrero de 2027.
  assert.equal(supportStatus("2027-02", "2026-12"), "ultimo-anio");
  assert.equal(supportStatus("2027-02", "2027-02"), "ultimo-anio");
  assert.equal(supportStatus("2027-02", "2027-03"), "vencido");
  // Con solo el año, cuenta hasta diciembre.
  assert.equal(supportStatus("2027", "2027-12"), "ultimo-anio");
  assert.equal(supportStatus("2027", "2028-01"), "vencido");
  assert.equal(supportStatus("2031-01", "2026-12"), "vigente");
});
