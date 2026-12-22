import type { Metadata } from "next";
import HighIntentGuidePage, {
  type GuideFaqItem,
  type GuideItem,
  type GuideRelatedLink,
} from "@/components/seo/HighIntentGuidePage";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { BRAND_REPAIR_PRICES, PLACA_REVISION_PRICE, formatArsPrice } from "@/lib/repairPrices";
import { REVIEW_COST_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES } from "@/lib/infoGuides";

const SITE_URL = getSiteUrl();
const PAGE_PATH = "/guias/pantalla-con-lineas-causas-reparacion";
const { samsung, motorola, xiaomi } = BRAND_REPAIR_PRICES;

export const metadata: Metadata = buildWebsiteMetadata({
  path: PAGE_PATH,
  title: "Pantalla con Líneas en Celular: Causas y Reparación",
  description:
    "Rayas, líneas o parpadeo en la pantalla del celular: por qué salen, cómo saber si es módulo, flex o placa y cuánto sale el arreglo en CABA.",
  keywords: [
    "pantalla con lineas celular",
    "display con rayas verticales",
    "reparacion pantalla caba",
    "cambio modulo celular",
    "service tecnico recoleta",
  ],
  openGraphTitle: "Pantalla con Líneas en Celular: Causas y Reparación | Team Celular",
  openGraphDescription:
    "Guía para diagnosticar líneas en pantalla y saber cuándo conviene cambio de módulo o revisión de placa.",
  openGraphImagePath: "/opengraph-image.png",
  openGraphImageAlt: "Pantalla con líneas en celular y diagnóstico técnico",
  twitterTitle: "Pantalla con Líneas: Causas y Reparación | Team Celular",
  twitterDescription:
    "Cómo distinguir una falla de módulo, de flex o de placa.",
  languages: {
    "es-AR": PAGE_PATH,
  },
});

const symptoms: GuideItem[] = [
  {
    title: "Rayas o líneas, verticales u horizontales",
    description:
      "Suelen aparecer después de golpes, presión o flex fatigado. Pueden ser fijas o intermitentes.",
  },
  {
    title: "Parpadeo de pantalla",
    description:
      "El brillo cambia solo o titila. Puede ser daño del panel o un problema de alimentación en la placa.",
  },
  {
    title: "Zonas sin imagen",
    description:
      "Parte del display queda negra o con color alterado, incluso cuando el touch sigue respondiendo.",
  },
  {
    title: "Touch errático junto a líneas",
    description:
      "Si fallan la imagen y el táctil a la vez, suele estar dañado el módulo completo.",
  },
];

const diagnostics: GuideItem[] = [
  {
    title: "Prueba visual y táctil por zonas",
    description:
      "Marcamos dónde fallan la imagen y el táctil para saber si el problema está en el panel o en la conexión.",
  },
  {
    title: "Chequeo de flex y conectores",
    description:
      "Revisamos los conectores, el contacto y el estado del flex de la pantalla.",
  },
  {
    title: "Test con módulo de referencia",
    description:
      "Cuando hay un módulo de prueba compatible, lo conectamos. Si con ese módulo se ve bien, la placa no es la causa.",
  },
  {
    title: "Revisión de línea de video en placa",
    description:
      "Si las líneas siguen con un módulo sano, medimos el circuito de imagen de la placa.",
  },
];

const planSteps: GuideItem[] = [
  {
    title: "Ubicar el origen del daño",
    description:
      "Primero vemos si la falla viene del módulo, del flex o de la placa.",
  },
  {
    title: "Reemplazo de módulo cuando corresponde",
    description:
      "Si el panel está dañado, cambiamos el módulo completo y probamos brillo, color y táctil.",
  },
  {
    title: "Ajuste de conectores o flex",
    description:
      "Si la falla está solo en la conexión, se corrige sin cambiar la pantalla.",
  },
  {
    title: "Placa, solo si hace falta",
    description:
      "Si la falla no depende de la pantalla, te pasamos aparte el costo y el plazo de la revisión de placa.",
  },
];

const faq: GuideFaqItem[] = [
  {
    question: "¿Por qué salen rayas en la pantalla del celular?",
    answer:
      "Lo más común es un golpe, presión sobre el vidrio o un flex gastado. También pueden aparecer si entró líquido. Para saber cuál es la causa, revisamos el flex y los conectores antes de cambiar la pantalla.",
  },
  {
    question: "¿Cuánto sale arreglar una pantalla con líneas?",
    answer: `Si hay que cambiar el módulo, sale desde ${formatArsPrice(samsung[0].from)} en Samsung Galaxy A y M, ${formatArsPrice(motorola[0].from)} en Moto E y G, y ${formatArsPrice(xiaomi[0].from)} en Redmi, Note y POCO. ${REVIEW_COST_MESSAGE} Si hace falta revisar la placa, cuesta ${formatArsPrice(PLACA_REVISION_PRICE)}: se cobra aunque no se repare y se descuenta si aceptás el arreglo.`,
  },
  {
    question: "¿Siempre hay que cambiar la pantalla cuando aparecen líneas?",
    answer:
      "No. En algunos equipos la causa es el flex o el conector. Revisalo antes de comprar un módulo.",
  },
  {
    question: "¿Puede empeorar si sigo usando el celular así?",
    answer:
      "Sí. Otro golpe o la presión sobre el panel pueden sumar líneas y dejarte sin imagen.",
  },
  {
    question: "¿Las líneas pueden venir de la placa?",
    answer:
      "Sí, aunque es menos frecuente. Si con un módulo sano las líneas siguen, revisamos el circuito de imagen de la placa.",
  },
  {
    question: "¿Cuánto tarda un cambio de pantalla con diagnóstico?",
    answer:
      "El cambio de módulo suele llevar de 2 a 4 horas con repuesto en stock. Si hay que revisar la placa, el informe lleva hasta 72 horas hábiles.",
  },
];

const relatedLinks: GuideRelatedLink[] = [
  { href: "/guias/reparacion-pantalla-celular", label: "Precios de pantalla y calidades de repuesto" },
  { href: "/reparaciones/cambio-pantalla-caba", label: "Servicio de cambio de pantalla" },
  { href: "/guias/pin-de-carga-suelto-solucion", label: "Pin de carga dañado: cómo saberlo" },
  { href: "/presupuesto-reparacion#solicitar-presupuesto", label: "Solicitar presupuesto" },
  { href: "/guias/fallas-flex-interconexion-conectores-fpc", label: "Qué es el flex y cómo falla" },
  { href: "/guias/celular-mojado-que-hacer", label: "Celular mojado: primeros pasos" },
  { href: INFO_GUIDES.codigos.path, label: "Códigos para probar la pantalla y el táctil" },
  { href: "/reparaciones/cambio-flex-caba", label: "Cambio de flex en CABA" },
];

export default function ScreenLinesGuidePage() {
  return (
    <HighIntentGuidePage
      siteUrl={SITE_URL}
      pagePath={PAGE_PATH}
      pageLabel="Pantalla con líneas"
      title="Pantalla con lineas en celular: causas y reparacion"
      heroDescription="Si a tu celular le salieron rayas o líneas en la pantalla, suele fallar el módulo o el flex que lo conecta. Con menos frecuencia, el problema está en la placa. Lo revisamos en Paraguay 2451 (Recoleta) y Amenábar 2032 (Belgrano), CABA, antes de cambiar una pieza."
      badge="Decisión de reparación"
      readingTime="5 min"
      publishedTime="2026-04-16T00:00:00Z"
      modifiedTime="2026-12-22T00:00:00Z"
      imagePath="/opengraph-image.png"
      heroPoints={[
        "Hacé una copia de tus datos mientras la pantalla todavía se ve.",
        "No aprietes el vidrio ni la zona de las líneas: puede empeorar.",
        "Te pasamos el precio antes de reparar.",
      ]}
      symptomsTitle="¿Cuáles son los síntomas frecuentes de pantalla con líneas?"
      symptomsDescription="Fijate cuál se parece a lo que ves y contanos si hubo un golpe o si se mojó."
      symptoms={symptoms}
      diagnosisTitle="¿Cómo diagnosticamos líneas en pantalla?"
      diagnosisDescription="Buscamos la causa antes de cambiar piezas."
      diagnostics={diagnostics}
      planTitle="¿Cómo reparamos la pantalla con líneas?"
      planDescription="El arreglo depende de dónde está la falla."
      planSteps={planSteps}
      faq={faq}
      relatedLinks={relatedLinks}
      whatsappText="Hola Team Celular, vi la guía de pantalla con líneas y quiero diagnóstico para mi equipo"
    />
  );
}
