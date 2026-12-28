import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

// Google trata como señal de alerta cambiar la fecha de una página sin cambiar su contenido:
// https://developers.google.com/search/docs/fundamentals/creating-helpful-content
const DATE = /\d{4}-\d{2}-\d{2}(T[\d:.]+(Z|[+-]\d{2}:\d{2})?)?|\d{1,2} de [a-z]+ de \d{4}/g;

/** Archivos del diff (-U0) donde lo único que cambia son fechas. */
export function onlyDateChanges(diff) {
  return diff.split(/^diff --git /m).slice(1).flatMap((block) => {
    const lines = block.split("\n").slice(block.split("\n").findIndex((l) => l.startsWith("@@")));
    const pick = (sign) => lines.filter((l) => l[0] === sign && l.slice(1).trim()).map((l) => l.slice(1).trim());
    const [before, after] = [pick("-"), pick("+")];
    const plain = (list) => list.map((l) => l.replace(DATE, "FECHA")).join("\n");
    return before.length && before.join("\n") !== after.join("\n") && plain(before) === plain(after)
      ? [block.split("\n")[0]]
      : [];
  });
}

test("detecta una fecha cambiada sin contenido y acepta la que acompaña un cambio", () => {
  const head = "diff --git a/x.tsx b/x.tsx\n--- a/x.tsx\n+++ b/x.tsx\n@@ -1 +1 @@\n";
  const date = '-  modifiedTime="2026-10-01T00:00:00Z"\n+  modifiedTime="2026-12-22T00:00:00Z"\n';
  assert.equal(onlyDateChanges(head + date).length, 1);
  assert.equal(onlyDateChanges(`${head}${date}@@ -9 +9 @@\n-Desde $15.000\n+Desde $25.000\n`).length, 0);
});

test("ninguna página cambia su fecha sin cambiar el contenido", (t) => {
  const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 });
  let diff;
  try {
    // En CI se prueba el merge del PR y su primer padre es main; en local, la rama contra main.
    const base = process.env.GITHUB_ACTIONS ? "HEAD^1" : git("merge-base", "origin/main", "HEAD").trim();
    // Las listas de precios quedan afuera: su fecha dice cuándo se verificaron los valores.
    // El sitemap también: copia las fechas de las páginas, que sí se comparan acá.
    diff = git("diff", "-U0", base, "--", "src", ":!src/lib/repairPrices.ts", ":!src/app/sitemap.ts", ":!src/app/(site)/reparaciones/iphone/iphoneModels.ts");
  } catch {
    return t.skip("sin historial de git para comparar");
  }
  assert.deepEqual(onlyDateChanges(diff), [], "Cambió solo la fecha. Actualizala cuando cambie el contenido de la página.");
});
