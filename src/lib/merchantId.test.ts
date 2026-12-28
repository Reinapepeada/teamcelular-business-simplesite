import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { merchantId } from "./merchantId.ts";
import { sanitizeMeasurementProperties } from "./analytics/measurement.ts";

test("el id coincide con el del feed, también en slugs largos", () => {
    assert.equal(merchantId("cable-usb-c"), "cable-usb-c");
    for (const length of [51, 55, 56, 64, 119, 200]) {
        const slug = "ñ-cable-".repeat(30).slice(0, length);
        assert.equal(merchantId(slug), `tc-${createHash("sha256").update(slug).digest("hex").slice(0, 40)}`);
    }
});

test("item_name admite la puntuación de los productos y las demás etiquetas no", () => {
    const name = 'Cable 4K, HDMI + USB-C (2 m) 1/2"';
    assert.deepEqual(sanitizeMeasurementProperties({ item_name: name, cta_name: name }), { item_name: name });
});
