import assert from "node:assert/strict";
import test from "node:test";
import { iphonePriceList } from "@/lib/iphonePriceList";

// Contrato con Fido: cambiar la forma de esta lista rompe los presupuestos.
test("la lista pública de iPhone mantiene el formato que lee Fido", () => {
  const list = iphonePriceList();
  assert.match(list.actualizado, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(Object.keys(list.modelos).length, 26);
  assert.deepEqual(list.modelos["13"].trabajos.pantalla_soft_oled, { efectivo: 261000, transferencia: 287100, tarjeta: 302800 });
  assert.ok(list.modelos["13"].trabajos.pantalla_incell);
  assert.equal(list.modelos["17"].trabajos.bateria_economica, undefined);
  for (const { trabajos } of Object.values(list.modelos))
    for (const [job, price] of Object.entries(trabajos)) {
      assert.match(job, /^(pantalla_(soft_oled|incell)|bateria_(economica|ampsentrix)|flex_carga)$/);
      assert.ok(price.efectivo > 0);
    }
});
