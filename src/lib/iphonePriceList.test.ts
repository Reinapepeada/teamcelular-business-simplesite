import assert from "node:assert/strict";
import test from "node:test";
import { iphonePriceList } from "@/lib/iphonePriceList";
import { GET } from "@/app/api/precios/iphone/route";

// Contrato con Fido: cambiar la forma de esta lista rompe los presupuestos.
test("la lista de iPhone mantiene el formato que lee Fido", () => {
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

test("la lista solo responde con la clave correcta", async () => {
  const ask = (authorization?: string) =>
    GET(new Request("https://teamcelular.com/api/precios/iphone", { headers: authorization ? { authorization } : {} }));
  delete process.env.PRICE_LIST_TOKEN;
  assert.equal(ask("Bearer undefined").status, 404);
  process.env.PRICE_LIST_TOKEN = "clave-de-prueba";
  assert.equal(ask().status, 404);
  assert.equal(ask("Bearer otra").status, 404);
  const ok = ask("Bearer clave-de-prueba");
  assert.equal(ok.status, 200);
  assert.deepEqual(await ok.json(), iphonePriceList());
});
