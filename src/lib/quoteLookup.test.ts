import assert from "node:assert/strict";
import { lookupQuote } from "./quoteLookup";

// Ejecutar con: npx tsx src/lib/quoteLookup.test.ts

// iPhone con dos opciones de pantalla: rango del piso al precio de lista.
const iphone13 = lookupQuote("iPhone", "iPhone 13", ["Pantalla"]);
assert.equal(iphone13?.precision, "range");
assert.equal(iphone13?.from, 153000);
assert.equal(iphone13?.to, 261000);

// iPhone con una sola opción de pantalla: precio puntual de lista.
const iphone11 = lookupQuote("iPhone", "iPhone 11", ["Pantalla"]);
assert.equal(iphone11?.precision, "exact");
assert.equal(iphone11?.from, 126000);

// El modelo mas largo gana: "iPhone 13" tambien esta contenido en "13 Pro Max".
const proMax = lookupQuote("Apple", "iphone 13 pro max", ["Pantalla"]);
assert.equal(proMax?.to, 288000);
assert.equal(proMax?.from, 171000);

// Sin acentos ni mayusculas tiene que resolver igual.
assert.equal(lookupQuote("", "IPHONE 14 PRO", ["Batería"])?.from, 108000);

// Dos opciones de batería: rango de la económica a la Ampsentrix, con las formas de pago.
const battery14 = lookupQuote("", "iPhone 14", ["Batería"]);
assert.deepEqual([battery14?.precision, battery14?.from, battery14?.to], ["range", 108000, 135000]);
assert.match(battery14?.note ?? "", /en efectivo.*3 cuotas/);

// Sin precio de batería cargado no se muestra nada.
assert.equal(lookupQuote("", "iPhone 17", ["Batería"]), null);

// Marca reconocida sin modelo cargado: rango de gama, no numero puntual.
const galaxy = lookupQuote("Samsung", "Galaxy A54", ["Pantalla"]);
assert.equal(galaxy?.precision, "range");
assert.equal(galaxy?.from, 69000);
assert.equal(galaxy?.to, 1199900);

// Alias de submarca.
assert.equal(lookupQuote("Redmi", "Note 13", ["Batería"])?.precision, "range");

// Sin precio de lista para esa falla: no se inventa nada.
assert.equal(lookupQuote("iPhone", "iPhone 13", ["Placa"]), null);

// Marca desconocida: silencio, no un numero equivocado.
assert.equal(lookupQuote("Nokia", "3310", ["Pantalla"]), null);

// Sin falla elegida todavia.
assert.equal(lookupQuote("iPhone", "iPhone 13", []), null);

console.log("quoteLookup: ok");
