import type { Metadata } from "next";
import HighIntentGuidePage, {
  type GuideFaqItem,
  type GuideItem,
  type GuideRelatedLink,
} from "@/components/seo/HighIntentGuidePage";
import { PLACA_REVISION_PRICE, formatArsPrice } from "@/lib/repairPrices";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";

const SITE_URL = getSiteUrl();
const PAGE_PATH = "/guias/face-id-touch-id-no-funciona";

export const metadata: Metadata = buildWebsiteMetadata({
  path: PAGE_PATH,
  title: "Face ID o Touch ID no Funciona: Causas y Solución",
  description:
    "¿Face ID no está disponible o Touch ID no lee la huella? Cómo saber si es software, flex, sensor o placa. Revisión de iPhone en Recoleta y Belgrano.",
  keywords: [
    "face id no funciona",
    "touch id no funciona",
    "reparacion iphone face id",
    "sensor biometrico celular",
    "microelectronica iphone caba",
  ],
  openGraphTitle: "Face ID o Touch ID no Funciona: Causas y Solución | Team Celular",
  openGraphDescription:
    "¿Face ID no está disponible o Touch ID no lee la huella? Cómo saber si es software, flex, sensor o placa. Revisión de iPhone en Recoleta y Belgrano.",
  openGraphImagePath: "/opengraph-image.png",
  openGraphImageAlt: "Diagnóstico de Face ID y Touch ID",
  twitterTitle: "Face ID o Touch ID no Funciona | Team Celular",
  twitterDescription:
    "Cómo saber si la falla de Face ID o Touch ID es de software, flex, sensor o placa.",
  languages: {
    "es-AR": PAGE_PATH,
  },
});

const symptoms: GuideItem[] = [
  {
    title: "Face ID no disponible",
    description:
      "El sistema muestra error permanente y no permite configurar reconocimiento facial.",
  },
  {
    title: "Touch ID no reconoce huella",
    description:
      "Detecta el botón pero no valida la huella o demora demasiado en autenticar.",
  },
  {
    title: "Falla tras golpe o cambio de pantalla",
    description:
      "Intervenciones previas o impacto pueden afectar sensores, flex o calibración.",
  },
  {
    title: "Cámara frontal con comportamiento raro",
    description:
      "Si la cámara frontal falla junto con Face ID, suele haber problema compartido en módulo superior.",
  },
];

const diagnostics: GuideItem[] = [
  {
    title: "Verificación de historial del equipo",
    description:
      "Identificamos si hubo apertura previa, repuestos no compatibles o golpes recientes.",
  },
  {
    title: "Prueba de módulos asociados",
    description:
      "Revisamos cámara frontal, sensor de proximidad y flex vinculados al sistema biométrico.",
  },
  {
    title: "Control de conectores y soldaduras",
    description:
      "Validamos continuidad física y eléctrica para descartar cortes o sulfatación.",
  },
  {
    title: "Diagnóstico de placa lógica",
    description:
      "Cuando el módulo está sano, analizamos circuito para confirmar si requiere microelectrónica.",
  },
];

const planSteps: GuideItem[] = [
  {
    title: "Descartar problema de software",
    description:
      "Primero se revisa configuración, actualización y estado del sistema para evitar cambios innecesarios.",
  },
  {
    title: "Reparar o reemplazar flex/módulo",
    description:
      "Si el flex o el módulo están dañados, te decimos qué repuesto hay y qué funciones conserva antes de cambiarlo.",
  },
  {
    title: "Intervención de microelectrónica",
    description:
      `Si la falla está en la placa, la revisión cuesta ${formatArsPrice(PLACA_REVISION_PRICE)}. Se cobra aunque no repares y se descuenta si reparás. El precio y el plazo del arreglo van por escrito.`,
  },
  {
    title: "Pruebas funcionales finales",
    description:
      "Probamos Face ID o Touch ID, la cámara frontal y el resto del equipo antes de entregarlo.",
  },
];

const faq: GuideFaqItem[] = [
  {
    question: "¿Cambiar la pantalla puede afectar Face ID o Touch ID?",
    answer:
      "Sí, si se daña un flex o un conector al abrir el equipo. Si además se cambió la cámara frontal de un iPhone 12 o posterior, Face ID no funciona hasta completar el Asistente de reparación.",
  },
  {
    question: "¿Siempre se puede recuperar Face ID?",
    answer:
      "No siempre. Si la falla es de software o falta calibrar, puede resolverse sin cambiar piezas. Si se dañaron los sensores, puede no recuperarse. Te lo decimos después de revisarlo.",
  },
  {
    question: "¿Touch ID falla también por humedad?",
    answer:
      "Sí. La humedad puede sulfatar conectores y afectar lectura del sensor o comunicación con placa.",
  },
  {
    question: "¿Cuánto tarda un diagnóstico biométrico?",
    answer:
      "El plazo depende de la falla y de las pruebas necesarias. Si hay que revisar la placa, la evaluación puede llevar más tiempo. Te confirmamos el alcance y el plazo antes de avanzar.",
  },
];

const relatedLinks: GuideRelatedLink[] = [
  { href: "/guias/reparacion-iphone-buenos-aires", label: "Reparación de iPhone" },
  { href: "/reparaciones/reparacion-placa-caba", label: "Revisión de placa" },
  { href: "/guias/asistente-de-reparacion-iphone", label: "Asistente de reparación del iPhone" },
  { href: "/presupuesto-reparacion#solicitar-presupuesto", label: "Solicitar diagnóstico" },
];

export default function FaceIdTouchIdGuidePage() {
  return (
    <HighIntentGuidePage
      siteUrl={SITE_URL}
      pagePath={PAGE_PATH}
      pageLabel="Face ID / Touch ID"
      title="Face ID o Touch ID no funciona: causas y solucion"
      heroDescription="Cuando Face ID o Touch ID dejan de andar, la falla puede ser de software, flex, sensores o placa. En Team Celular revisamos el equipo en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032). Después te confirmamos el plazo."
      badge="Diagnóstico avanzado"
      readingTime="6 min"
      publishedTime="2026-04-16T00:00:00Z"
      modifiedTime="2026-08-20T00:00:00Z"
      imagePath="/opengraph-image.png"
      heroPoints={[
        "Si empezó después de mojarse, traelo apagado y no lo cargues.",
        "Si empezó después de un arreglo, contanos qué pieza se cambió.",
        "Si el iPhone muestra «Finalizar reparación», falta calibrar la pieza que se cambió.",
      ]}
      symptomsTitle="¿Cuáles son los síntomas habituales en sensores biométricos?"
      symptomsDescription="Estos escenarios son los que más vemos en equipos que llegan a laboratorio."
      symptoms={symptoms}
      diagnosisTitle="¿Cómo diagnosticamos Face ID y Touch ID en taller?"
      diagnosisDescription="El objetivo es confirmar el origen real y evitar intervenciones que no solucionan el problema."
      diagnostics={diagnostics}
      planTitle="¿Cuál es la ruta de solución recomendada?"
      planDescription="Se prioriza el camino menos invasivo y se escala solo si hace falta."
      planSteps={planSteps}
      faq={faq}
      relatedLinks={relatedLinks}
      whatsappText="Hola Team Celular, vi la guía de Face ID/Touch ID y quiero evaluar mi iPhone"
    />
  );
}
