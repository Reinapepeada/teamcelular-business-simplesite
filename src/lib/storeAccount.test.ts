import assert from "node:assert/strict";
import test from "node:test";

import { StoreApiError } from "./storeApi.ts";
import { errorDeCodigo, errorDeMail, estadoDelPedido, mensajeDeCuenta } from "./storeAccount.ts";
import { blockedOnPrivatePage } from "./analytics/posthog.ts";

test("valida mail y código antes de llamar a la API", () => {
  assert.equal(errorDeMail(""), "Poné tu mail.");
  assert.equal(errorDeMail("ana@"), "Ese mail no parece válido.");
  assert.equal(errorDeMail(" ana@example.com "), null);
  assert.equal(errorDeCodigo("12345"), "El código tiene 6 números.");
  assert.equal(errorDeCodigo("123456"), null);
});

test("traduce errores del backend sin revelar si existe la cuenta", () => {
  const error = (code: string, status = 400) => new StoreApiError("x", status, code.toUpperCase(), null, null, [], []);
  assert.match(mensajeDeCuenta(error("invalid_code")), /vencido o ya usado/);
  assert.match(mensajeDeCuenta(error("rate_limit_exceeded", 429)), /Esperá/);
  assert.match(mensajeDeCuenta(error("product_in_stock", 409)), /Ya hay stock/);
  assert.match(mensajeDeCuenta(new Error("red")), /Probá de nuevo/);
});

test("estado del pedido en palabras", () => {
  assert.equal(estadoDelPedido({ status: "pending_payment", fulfillment_status: "pending", delivery_mode: "pickup" }), "Pago pendiente");
  assert.equal(estadoDelPedido({ status: "paid", fulfillment_status: "ready", delivery_mode: "pickup" }), "Listo para retirar");
  assert.equal(estadoDelPedido({ status: "paid", fulfillment_status: "shipped", delivery_mode: "shipping" }), "En camino");
});

test("cuenta y checkout sólo miden eventos de resultado", () => {
  assert.equal(blockedOnPrivatePage("/cuenta", "$pageview"), true);
  assert.equal(blockedOnPrivatePage("/cuenta", "$autocapture"), true);
  assert.equal(blockedOnPrivatePage("/cuenta", "account_login"), false);
  assert.equal(blockedOnPrivatePage("/checkout/exito", "purchase"), false);
  assert.equal(blockedOnPrivatePage("/checkout/exito", "account_login"), true);
  assert.equal(blockedOnPrivatePage("/cuentas-claras", "$pageview"), false);
  assert.equal(blockedOnPrivatePage("/tienda/funda", "stock_alert_submit"), false);
});
