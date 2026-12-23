import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

// Misma idea que Slop Sans (https://slopsans.context.dev), que solo entiende inglés: frases hechas en español.
// shortcut: detecta frases de la lista, no texto hueco escrito con otras palabras; sumar acá las que aparezcan.
const CLICHES = [
  /al siguiente nivel|marca(mos|n)? la diferencia|en (buenas|las mejores) manos/i,
  /soluci(ón|ones) (integral|a medida|personalizad|innovador|a tu medida)/i,
  /\b(excelencia|vanguardia|tecnología de punta|última generación)\b/i,
  /\b(ser|somos) (referentes?|referencia|líderes)\b/i,
  /en (el mundo actual|la era digital)|(cabe|vale la pena|es importante) (destacar|mencionar)/i,
  /\ben (resumen|conclusión|definitiva),/i,
  /\bno (solo|sólo|solamente)\b[^.\n]{1,80}\bsino\b/i,
  /, (garantizando|asegurando|brindando|ofreciendo|permitiendo) /i,
  /\b(brindamos|nos especializamos|nos dedicamos a)\b/i,
  /(trato|atención|seguimiento) (cercan|personalizad)[oa]/i,
  /amplia (experiencia|trayectoria|gama)|equipamiento real|uso intensivo/i,
  /buenas prácticas|(extender|alargar|mejoran?) (la vida útil|(la )?autonomía)/i,
  /\b(potenciá|maximizá|descubrí (la|el|nuestr\w+)|revolucion\w+)\b/i,
];

/** Frases hechas de un texto, con su línea. */
export function findCliches(text) {
  return text.split("\n").flatMap((line, i) =>
    CLICHES.flatMap((cliche) => line.match(cliche)?.[0] ?? []).map((found) => `${i + 1}: «${found}»`),
  );
}

test("detecta frases hechas y deja pasar datos concretos", () => {
  assert.equal(findCliches("Llevamos tu celular al siguiente nivel.\nTrato cercano en cada caso.").length, 2);
  assert.equal(findCliches("No solo reparamos celulares, sino que cuidamos tus datos.").length, 1);
  assert.deepEqual(findCliches("Cambiamos la pantalla en 2 a 4 horas.\nRevisá la potencia, no solo la capacidad."), []);
});

test("el texto del sitio no tiene frases hechas", () => {
  const found = readdirSync("src", { recursive: true })
    .filter((file) => /\.tsx?$/.test(file) && !/\.test\.ts$/.test(file))
    .flatMap((file) => findCliches(readFileSync(`src/${file}`, "utf8")).map((hit) => `src/${file}:${hit}`));
  assert.deepEqual(found, [], "Cambiá la frase por un dato: qué se hace, cuánto tarda o cuánto sale.");
});
