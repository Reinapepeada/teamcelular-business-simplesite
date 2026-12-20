import type { Metadata } from "next";
import Link from "next/link";
import HighIntentGuidePage, {
  type GuideFaqItem,
  type GuideItem,
  type GuideRelatedLink,
} from "@/components/seo/HighIntentGuidePage";
import BandTable from "@/components/guides/BandTable";
import ChoicePanels from "@/components/guides/ChoicePanels";
import { CauseTrack } from "@/components/guides/GuideVisuals";
import { REVIEW_COST_MESSAGE, SCREEN_BATTERY_TIMING_MESSAGE } from "@/lib/copyStandards";
import { PLACA_REVISION_PRICE, POPULAR_REPAIR_PRICES, PRICES_UPDATED_LABEL, formatArsPrice } from "@/lib/repairPrices";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";

const SITE_URL = getSiteUrl();
const PAGE_PATH = "/guias/pantalla-con-lineas-causas-reparacion";

export const metadata: Metadata = buildWebsiteMetadata({
  path: PAGE_PATH,
  title: "Pantalla con Líneas en Celular: Causas y Reparación",
  description:
    "Líneas, parpadeo o manchas en la pantalla: cómo saber si es display, flex o placa. Diagnóstico sin turno en Recoleta y Belgrano, CABA.",
  keywords: [
    "pantalla con lineas celular",
    "display con rayas verticales",
    "reparacion pantalla caba",
    "cambio modulo celular",
    "service tecnico recoleta",
  ],
  openGraphTitle: "Pantalla con Líneas en Celular: Causas y Reparación | Team Celular",
  openGraphDescription:
    "Guía para diagnosticar líneas en pantalla y saber cuándo conviene cambiar el módulo o revisar la placa.",
  openGraphImagePath: "/opengraph-image.png",
  openGraphImageAlt: "Pantalla con líneas en celular y diagnóstico técnico",
  twitterTitle: "Pantalla con Líneas: Causas y Reparación | Team Celular",
  twitterDescription:
    "Cómo decidir entre cambiar el display, revisar el flex o reparar la placa.",
  languages: {
    "es-AR": PAGE_PATH,
  },
});

const ORIGINS = ["Pantalla", "Flex", "Placa"];

const symptoms: GuideItem[] = [
  {
    title: "Líneas verticales u horizontales",
    description:
      "Suelen aparecer después de un golpe, de presión sobre la pantalla o con el flex fatigado. Pueden ser fijas o aparecer y desaparecer.",
  },
  {
    title: "Parpadeo de pantalla",
    description:
      "El brillo cambia solo o la imagen titila. Puede ser daño del panel o un problema de alimentación en la placa.",
  },
  {
    title: "Zonas sin imagen",
    description:
      "Parte de la pantalla queda negra o con el color alterado, aunque el táctil siga respondiendo.",
  },
  {
    title: "Táctil errático junto a las líneas",
    description:
      "Cuando fallan la imagen y el táctil a la vez, suele estar dañado el módulo completo.",
  },
];

// Mismo contenido que `symptoms`, ordenado para el selector: qué ves, dónde suele estar la causa y qué hacemos.
const SYMPTOM_PANELS = [
  { label: "Líneas", origin: ["Pantalla", "Flex"], heading: "Panel dañado o flex fatigado", body: symptoms[0].description, action: "Revisamos imagen y táctil por zonas, y el flex y sus conectores. Si el panel está dañado, se cambia el módulo. Si es la conexión, a veces alcanza con ajustarla." },
  { label: "Parpadeo", origin: ["Pantalla", "Placa"], heading: "Panel o alimentación en placa", body: symptoms[1].description, action: "Probamos con un módulo de referencia. Si con un módulo sano sigue titilando, se revisa el circuito de imagen en la placa." },
  { label: "Zonas negras o con otro color", origin: ["Pantalla"], heading: "Panel dañado", body: symptoms[2].description, action: "Se cambia el módulo y se prueban brillo, color y táctil antes de entregarlo." },
  { label: "Líneas y táctil que falla", origin: ["Pantalla"], heading: "Módulo completo", body: symptoms[3].description, action: "Se cambia el módulo de pantalla, que trae el vidrio, el táctil y el display juntos." },
];

const diagnostics: GuideItem[] = [
  {
    title: "Prueba visual y táctil por zonas",
    description:
      "Marcamos dónde falla la imagen y dónde el táctil para saber si el problema está en el panel o en la conexión.",
  },
  {
    title: "Chequeo de flex y conectores",
    description:
      "Revisamos el estado de los conectores, la presión de contacto y el flex del display.",
  },
  {
    title: "Prueba con un módulo de referencia",
    description:
      "Cuando se puede, conectamos un módulo sano para confirmar si la placa funciona bien.",
  },
  {
    title: "Revisión de la línea de video en placa",
    description:
      "Si la falla sigue con un módulo sano, el circuito de imagen se revisa en el laboratorio de microelectrónica.",
  },
];

const planSteps: GuideItem[] = [
  {
    title: "Ubicar el origen del daño",
    description:
      "Primero se define si la falla viene del display, del flex o de la placa, para no cambiar piezas de más.",
  },
  {
    title: "Cambio de módulo cuando corresponde",
    description:
      "Si el panel está dañado, se instala un módulo nuevo y se prueban brillo, color y táctil.",
  },
  {
    title: "Ajuste de conectores o flex",
    description:
      "En los casos leves se corrige la conexión sin cambiar la pantalla completa.",
  },
  {
    title: "Placa solo si hace falta",
    description:
      "Si la falla no depende del display, se pasa a la reparación de microelectrónica.",
  },
];

const screenPrices = POPULAR_REPAIR_PRICES.filter((price) => price.name.startsWith("Cambio de pantalla"));

const faq: GuideFaqItem[] = [
  {
    question: "¿Siempre hay que cambiar la pantalla cuando aparecen líneas?",
    answer:
      "No siempre. En algunos equipos la causa es el flex o un conector. Por eso conviene el diagnóstico antes de comprar un módulo.",
  },
  {
    question: "¿Puede empeorar si sigo usando el celular así?",
    answer:
      "Sí. Otro golpe o presión sobre el panel pueden extender las líneas y terminar en una pantalla sin imagen.",
  },
  {
    question: "¿Las líneas pueden venir de la placa?",
    answer:
      "Sí, aunque es menos frecuente. Si con un módulo sano la falla sigue, se revisa el circuito de video en la placa.",
  },
  {
    question: "¿Cuánto tarda un cambio de pantalla con diagnóstico?",
    answer: SCREEN_BATTERY_TIMING_MESSAGE,
  },
];

const relatedLinks: GuideRelatedLink[] = [
  { href: "/guias/reparacion-pantalla-celular", label: "Guía completa de pantalla" },
  { href: "/reparaciones/cambio-pantalla-caba", label: "Servicio de cambio de pantalla" },
  { href: "/reparaciones/reparacion-placa-caba", label: "Revisión de placa" },
  { href: "/guias/pin-de-carga-suelto-solucion", label: "Pin de carga dañado: cómo saberlo" },
  { href: "/presupuesto-reparacion#solicitar-presupuesto", label: "Solicitar presupuesto" },
];

function SymptomTool() {
  return (
    <section className="space-y-6">
      <h2 className="tc-heading !text-[clamp(1.5rem,3.5vw,2.25rem)]">¿Las líneas vienen de la pantalla, del flex o de la placa?</h2>
      <ChoicePanels
        title="Elegí lo que se parece a tu pantalla"
        legend="Síntoma"
        name="pantalla-sintoma"
        options={SYMPTOM_PANELS.map((item) => ({
          label: item.label,
          panel: <>
            <CauseTrack label="Dónde suele estar la causa" steps={ORIGINS} active={item.origin} />
            <p className="text-xl font-semibold text-tc-silk">{item.heading}</p>
            <p className="text-tc-ash">{item.body}</p>
            <p className="text-tc-ash">{item.action}</p>
          </>,
        }))}
      />
      <div className="space-y-4 rounded-[28px] bg-tc-silk p-5 text-tc-charcoal sm:p-7 [&_a]:text-tc-link-ink [&_a]:underline">
        <p className="text-xs uppercase tracking-[0.12em]">Precios de Team Celular · Actualizados el {PRICES_UPDATED_LABEL}</p>
        <h3 className="text-xl font-semibold leading-tight">¿Cuánto sale arreglar una pantalla con líneas?</h3>
        <BandTable
          caption="Precio del cambio de pantalla por marca y de la revisión de placa"
          columns={["Arreglo", "Precio"]}
          rows={[
            ...screenPrices.map((price) => [price.href ? <Link key={price.name} href={price.href}>{price.name}</Link> : price.name, `${formatArsPrice(price.from)} a ${formatArsPrice(price.to)}`]),
            ["Revisión de placa, con informe", formatArsPrice(PLACA_REVISION_PRICE)],
          ]}
        />
        <p className="text-sm">{REVIEW_COST_MESSAGE}</p>
      </div>
    </section>
  );
}

export default function ScreenLinesGuidePage() {
  return (
    <HighIntentGuidePage
      siteUrl={SITE_URL}
      pagePath={PAGE_PATH}
      pageLabel="Pantalla con líneas"
      title="Pantalla con líneas en celular: causas y reparación"
      heroDescription="Team Celular, en Paraguay 2451 Recoleta y Amenábar 2032 Belgrano (CABA), diagnostica líneas en pantalla para identificar la causa real: display, flex o placa. Confirmamos el plazo según el modelo, el stock y el diagnóstico."
      badge="Decisión de reparación"
      readingTime="5 min"
      publishedTime="2026-04-16T00:00:00Z"
      modifiedTime="2026-12-20T00:00:00-03:00"
      imagePath="/opengraph-image.png"
      heroPoints={[
        "Las líneas pueden venir de la pantalla, del flex o de la placa.",
        "Antes de cambiar el módulo confirmamos que la placa funcione.",
        "Elegí tu síntoma abajo y mirá dónde suele estar la causa.",
      ]}
      symptomsTitle="¿Cuáles son los síntomas frecuentes de pantalla con líneas?"
      symptomsDescription="Reconocer el patrón de la falla ayuda a definir mejor el tipo de reparación."
      symptoms={symptoms}
      diagnosisTitle="¿Cómo diagnosticamos líneas en pantalla?"
      diagnosisDescription="El objetivo es ubicar la causa exacta para no cambiar piezas innecesarias."
      diagnostics={diagnostics}
      planTitle="¿Cómo reparamos la pantalla con líneas?"
      planDescription="Se corrige primero el componente con mayor probabilidad de éxito y menor costo."
      planSteps={planSteps}
      priceTable={<SymptomTool />}
      priceTablePosition="after-hero"
      faq={faq}
      relatedLinks={relatedLinks}
      whatsappText="Hola Team Celular, vi la guía de pantalla con líneas y quiero un diagnóstico para mi equipo"
    />
  );
}
