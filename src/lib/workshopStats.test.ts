import test from "node:test";
import assert from "node:assert/strict";
import { DELIVERY_TIMES, deliveryTimesText } from "./workshopStats";

test("los plazos son porcentajes acumulados y el texto usa los mismos números que la tabla", () => {
  for (const repair of ["screen", "battery"] as const) {
    const { rows } = DELIVERY_TIMES[repair];
    for (const { sameDay, nextDay, threeDays } of rows) assert.ok(sameDay < nextDay && nextDay < threeDays && threeDays <= 100);
    assert.match(deliveryTimesText(repair), new RegExp(`${rows[0].sameDay} %.*${rows[2].sameDay} %`));
  }
});
