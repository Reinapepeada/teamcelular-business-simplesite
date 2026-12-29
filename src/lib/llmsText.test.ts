import test from "node:test";
import assert from "node:assert/strict";
import { ARTICLES } from "../app/(site)/guias/articles";
import { IPHONE_MODELS, formatArs } from "../app/(site)/reparaciones/iphone/iphoneModels";
import { ALL_MODEL_PRICE_TABLES } from "./modelScreenPrices";
import { aiPricesText, llmsText } from "./llmsText";
import { htmlToMarkdown } from "./agentMarkdown";
import { faqPageJsonLd } from "./jsonLd";
import sitemap from "../app/sitemap";

test("los archivos para IA publican el precio vigente de cada modelo", () => {
  const text = aiPricesText();
  for (const model of IPHONE_MODELS) {
    const row = text.split("\n").find((line) => line.startsWith(`- ${model.name}:`));
    for (const price of [model.screen, model.battery, model.screenAlternative?.price, model.batteryAmpsentrix, model.chargingFlex]) {
      if (price) assert.ok(row?.includes(formatArs(price)), `${model.name} ${price}`);
    }
  }
  for (const { model, from } of ALL_MODEL_PRICE_TABLES.flat()) assert.ok(text.includes(`${model} ${formatArs(from)}`), model);
  assert.ok(llmsText().includes(text));
});

test("llms.txt enlaza todas las páginas informativas y de servicio del sitemap", async (t) => {
  t.mock.method(globalThis, "fetch", async (url: string | URL) => new Response(JSON.stringify(
    String(url).includes("/store/facets") ? { categories: [] } : { items: [], total: 0 },
  )));
  const text = llmsText();
  for (const { url } of await sitemap()) assert.ok(text.includes(`(${url})`), url);
  assert.equal(new Set(ARTICLES.map(({ href }) => href)).size, ARTICLES.length);
});

test("el Markdown no pega datos que en pantalla van separados", () => {
  const md = htmlToMarkdown(
    '<main><p><span>4,9</span><span class="flex"><span>423 reseñas</span></span></p><p>desde $149.900<span class="block text-xs">Incell</span></p><p><span class="mr-2">01</span>Ubicalo</p>' +
    '<details><summary><span class="group-open:hidden">Excelente ate… </span><span>Leer reseña completa</span></summary><p>Excelente atención</p></details></main>',
    "https://teamcelular.com/",
  );
  assert.match(md, /4,9 423 reseñas/);
  assert.match(md, /desde \$149\.900 Incell/);
  assert.match(md, /01 Ubicalo/);
  assert.ok(!md.includes("Excelente ate…"));
});

test("faqPageJsonLd conserva pregunta y respuesta visibles", () => {
  const [entity] = faqPageJsonLd([{ question: "¿A?", answer: "B" }]).mainEntity;
  assert.deepEqual([entity.name, entity.acceptedAnswer.text], ["¿A?", "B"]);
});
