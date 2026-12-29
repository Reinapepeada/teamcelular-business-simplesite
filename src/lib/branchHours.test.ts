import assert from "node:assert/strict";
import test from "node:test";
import { isBranchOpen } from "./branchHours.ts";

test("abre de lunes a viernes de 10:30 a 18:00, hora de Buenos Aires", () => {
  // Buenos Aires es UTC-3. El 28/12/2026 es lunes.
  assert.equal(isBranchOpen(new Date("2026-12-28T13:29:00Z")), false);
  assert.equal(isBranchOpen(new Date("2026-12-28T13:30:00Z")), true);
  assert.equal(isBranchOpen(new Date("2026-12-28T20:59:00Z")), true);
  assert.equal(isBranchOpen(new Date("2026-12-28T21:00:00Z")), false);
  // Lunes 23:30 en Buenos Aires ya es martes en UTC.
  assert.equal(isBranchOpen(new Date("2026-12-29T02:30:00Z")), false);
  assert.equal(isBranchOpen(new Date("2027-01-02T15:00:00Z")), false);
});
