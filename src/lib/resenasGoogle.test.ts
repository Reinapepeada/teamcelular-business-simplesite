import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { anotarParaResenas, datosParaResenas, entregaEstimada } from "./resenasGoogle.ts";

const ESPACIO = "tc:resenas-google";
const AHORA = 1_800_000_000_000;
const PLAZO = 7 * 24 * 60 * 60 * 1000;
const DATOS = { clave: "TC-1", email: "ana@example.test", envio: true };
const ID = createHash("sha256").update("tc.google-customer-reviews:v1:TC-1").digest("hex");

const memoria = () => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};

test("el correo solo vuelve para su pedido con un identificador estable distinto de la clave", async () => {
    const almacen = memoria();
    await anotarParaResenas(almacen, DATOS, AHORA);
    assert.deepEqual(JSON.parse(almacen.getItem(ESPACIO)!), {
        idPedido: ID, email: DATOS.email, envio: DATOS.envio, venceEn: AHORA + PLAZO,
    });
    assert.deepEqual(await datosParaResenas(almacen, DATOS.clave, AHORA), { idPedido: ID, email: DATOS.email, envio: DATOS.envio });
    assert.equal(await datosParaResenas(almacen, "TC-2", AHORA), null);
    assert.equal(await datosParaResenas(null, DATOS.clave, AHORA), null);
    await anotarParaResenas(almacen, DATOS, AHORA + 123);
    assert.equal((await datosParaResenas(almacen, DATOS.clave, AHORA + 123))?.idPedido, ID);
});

test("el auxiliar vencido se retira sin tocar lo guardado para recuperar el pedido", async () => {
    const almacen = memoria();
    almacen.setItem("tc.pedido", "fixture del pedido pendiente");
    await anotarParaResenas(almacen, DATOS, AHORA);
    assert.ok(await datosParaResenas(almacen, DATOS.clave, AHORA + PLAZO - 1));
    assert.equal(await datosParaResenas(almacen, DATOS.clave, AHORA + PLAZO), null);
    assert.equal(almacen.getItem(ESPACIO), null);
    assert.equal(almacen.getItem("tc.pedido"), "fixture del pedido pendiente");
});

test("compatibilidad con un checkout anterior todavía pendiente de confirmar", async () => {
    const almacen = memoria();
    almacen.setItem(ESPACIO, JSON.stringify(DATOS));
    assert.equal(await datosParaResenas(almacen, "otro-pedido", AHORA), null);
    assert.equal((await datosParaResenas(almacen, DATOS.clave, AHORA))?.idPedido, ID);
    const guardado = almacen.getItem(ESPACIO)!;
    assert.ok(!guardado.includes(DATOS.clave));
    assert.equal(JSON.parse(guardado).venceEn, AHORA + PLAZO);
});

test("dos lecturas simultáneas del auxiliar anterior recuperan los mismos datos", async () => {
    const almacen = memoria();
    almacen.setItem(ESPACIO, JSON.stringify(DATOS));
    const datos = { idPedido: ID, email: DATOS.email, envio: DATOS.envio };

    assert.deepEqual(await Promise.all([
        datosParaResenas(almacen, DATOS.clave, AHORA),
        datosParaResenas(almacen, DATOS.clave, AHORA),
    ]), [datos, datos]);
    assert.deepEqual(JSON.parse(almacen.getItem(ESPACIO)!), { ...datos, venceEn: AHORA + PLAZO });
});

test("el opt-in no usa ni modifica la anotación de otro pedido tras una lectura anterior", async () => {
    const almacen = memoria();
    almacen.setItem(ESPACIO, JSON.stringify(DATOS));
    const anterior = datosParaResenas(almacen, DATOS.clave, AHORA);
    const reciente = JSON.stringify({ ...DATOS, clave: "TC-NUEVO" });
    almacen.setItem(ESPACIO, reciente);
    assert.equal(await anterior, null);
    assert.equal(almacen.getItem(ESPACIO), reciente);
});

test("entrega: retiro hoy, envío +3 días, en hora argentina", () => {
    const hoy = new Date("2026-10-02T02:00:00Z"); // 1/10 23:00 en AR
    assert.equal(entregaEstimada(false, hoy), "2026-10-01");
    assert.equal(entregaEstimada(true, hoy), "2026-10-04");
});
