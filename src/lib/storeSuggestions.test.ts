import { test } from "node:test";
import assert from "node:assert/strict";
import type { VidrieraProduct } from "./fixbeeCatalog";
import { categoriasHermanas, elegirRelacionados, leerVistos, sumarVisto } from "./storeSuggestions.ts";

const producto = (storeSlug: string, stock: number) => ({ storeSlug, variants: [{ stock }] }) as unknown as VidrieraProduct;

test("sugiere primero la misma categoría con stock y nunca el producto actual ni repetidos", () => {
    const misma = [producto("cable-a", 3), producto("cable-agotado", 0), producto("actual", 5)];
    const resto = [producto("cable-a", 3), producto("cargador", 2), producto("funda", 0), producto("auricular", 1)];
    const slugs = elegirRelacionados("actual", misma, resto).map((p) => p.storeSlug);
    assert.deepEqual(slugs, ["cable-a", "cargador", "auricular", "cable-agotado"]);
    assert.deepEqual(elegirRelacionados("actual", [], [producto("actual", 1)]), []);
});

test("lo visto se lee sin confiar en lo guardado y el actual pasa al frente con tope", () => {
    const valido = { slug: "cable-a", name: "Cable A", image: "/store/products/cable-a/images/0/a" };
    const guardado = JSON.stringify([valido, { slug: "../admin", name: "x", image: "/a" }, { slug: "ok", name: "x", image: "javascript:alert(1)" },
        { slug: "ok2", name: "x", image: "//otro.sitio/a.png" }, "texto", null]);
    assert.deepEqual(leerVistos(guardado), [valido]);
    assert.deepEqual(leerVistos("no es json"), []);
    assert.deepEqual(leerVistos(null), []);
    const actual = { slug: "funda", name: "Funda", image: "https://cdn.ejemplo/funda.webp" };
    assert.deepEqual(sumarVisto([valido, actual], actual).map((v) => v.slug), ["funda", "cable-a"]);
    assert.equal(sumarVisto(Array.from({ length: 12 }, (_, i) => ({ ...valido, slug: `p-${i}` })), actual).length, 8);
});

test("power banks y cargadores son categorías hermanas", () => {
    const publicadas = ["Cable", "Cargador", "Cargador portatil", "Power bank"];
    assert.deepEqual(categoriasHermanas("Power bank", publicadas), ["Cargador portatil", "Cargador"]);
    assert.deepEqual(categoriasHermanas("Cable", publicadas), []);
});
