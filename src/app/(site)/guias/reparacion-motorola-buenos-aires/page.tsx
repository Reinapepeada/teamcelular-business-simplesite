import RepairWorkNotes from "@/components/repairs/RepairWorkNotes";
import Link from "next/link";
import type { Metadata } from "next";
import ArticleSchema from "@/components/seo/ArticleSchema";
import AuthorByline from "@/components/seo/AuthorByline";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ClosingCta from "@/components/brand/ClosingCta";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import GuideInterlinkSection from "@/components/seo/GuideInterlinkSection";
import { INSTALLMENTS_MESSAGE, MULTIBRAND_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import {
  FaBatteryFull,
  FaBolt,
  FaCamera,
  FaMobileAlt,
  FaMicrochip,
  FaWrench,
} from "react-icons/fa";
import { SiMotorola } from "react-icons/si";
import GuideByline, { formatGuideDate } from "@/components/seo/GuideByline";
import ScreenQuoteDetails from "@/components/repairs/ScreenQuoteDetails";
import ModelPriceQuote from "@/components/repairs/ModelPriceQuote";
import RepairFaqList from "@/components/repairs/RepairFaqList";
import BrandMark from "@/components/guides/BrandMark";
import ChoicePanels from "@/components/guides/ChoicePanels";
import FaultPanel from "@/components/guides/FaultPanel";
import { DataBand } from "@/components/seo/InfoGuidePage";
import {
  MODEL_PRICES_CONFIRMED_ON,
  MODEL_SCREEN_PRICES_PERIOD,
  MOTOROLA_BATTERY_PRICES,
  MOTOROLA_SCREEN_PRICES,
  formatPriceMonth,
  mergeModelPrices,
  type ModelPriceService,
} from "@/lib/modelScreenPrices";
import BrandWorkshopNotes from "@/components/seo/BrandWorkshopNotes";
import { BRAND_WORKSHOPS } from "@/lib/workshopStats";
import { BRANCHES } from "@/lib/businessProfile";
import { BRAND_REPAIR_PRICES, CHARGING_PORT_PRICE, PLACA_REVISION_RANGE, PRICES_UPDATED_LABEL, buildPriceOffers, formatArsPrice, otherPaymentsLabel, priceRangeOf } from "@/lib/repairPrices";

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const PAGE_PATH = "/guias/reparacion-motorola-buenos-aires";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

// Los rangos salen de repairPrices.ts, la misma fuente que el meta y el JSON-LD.
const [SCREEN_G, SCREEN_EDGE, SCREEN_RAZR, BATTERY_G, BATTERY_EDGE] = BRAND_REPAIR_PRICES.motorola;
const formatRange = (price: { from: number; to: number }) =>
  `${formatArsPrice(price.from)} a ${formatArsPrice(price.to)}`;

// Una fila por modelo: la usan el selector de arriba y la tabla.
const MODEL_PRICES = mergeModelPrices({
  pantalla: MOTOROLA_SCREEN_PRICES,
  "batería": MOTOROLA_BATTERY_PRICES,
});
// Reparación, cómo se nombra en el selector y cómo titula su columna.
const SERVICES: [ModelPriceService, string, string][] = [
  ["pantalla", "Cambio de pantalla", "Pantalla"],
  ["batería", "Cambio de batería", "Batería"],
];

// Una sola fecha para metadata, schema y las dos firmas visibles.
const MODIFIED_TIME = "2026-12-28T00:00:00Z";

export const metadata: Metadata = {
  title: "Servicio Técnico Motorola en CABA | Precios",
  description:
    `Servicio técnico Motorola en CABA, sin ser service oficial: Moto G y Edge en Recoleta y Belgrano. Pantalla desde ${formatArsPrice(SCREEN_G.from)} en 2-4 h con stock.`,
  keywords: [
    "reparacion motorola buenos aires",
    "service motorola caba",
    "cambio pantalla motorola",
    "reparacion moto g caba",
    "cambio bateria motorola recoleta",
    "reparacion motorola edge",
    "tecnico motorola buenos aires",
    "arreglo motorola g84",
    "cambio pin carga motorola",
    "servicio tecnico motorola caba",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  authors: [{ name: "Team Celular" }],
  creator: "Team Celular",
  publisher: "Team Celular",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Service Motorola en CABA: Recoleta y Belgrano | Team Celular",
    description:
      "Team Celular, Paraguay 2451 Recoleta CABA. Pantalla, batería y pin de carga de Motorola según modelo, stock y falla. Moto G, Edge y E.",
    type: "article",
    url: PAGE_URL,
    locale: "es_AR",
    images: [
      {
        url: "https://teamcelular.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Reparación técnica de Motorola en Team Celular, Recoleta CABA",
      },
    ],
    publishedTime: "2026-05-08T00:00:00Z",
    modifiedTime: MODIFIED_TIME,
    section: "Guías Técnicas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reparación de Motorola en CABA | Team Celular",
    description:
      "Team Celular, Paraguay 2451 Recoleta. Pantalla, batería y carga de Motorola según modelo, stock y falla.",
    images: ["https://teamcelular.com/opengraph-image.png"],
  },
};

const workNotes = [
  {
    title: "Ingreso y checklist técnico",
    description:
      "Anotamos IMEI y estado estético, y probamos antes de abrir: pantalla, táctil, cámaras, micrófono, parlantes, carga, WiFi y Bluetooth.",
    duration: "15 min",
  },
  {
    title: "Diagnóstico de laboratorio",
    description:
      "Revisamos pin de carga, batería y consumo antes de cotizar. Si hace falta revisión de placa, el informe tarda hasta 72 horas hábiles. El arreglo de placa lleva semanas y se confirma precio y plazo por escrito.",
    duration: "según la falla",
  },
  {
    title: "Reparación y calibración",
    description:
      "Instalamos el repuesto aprobado y probamos táctil, batería y carga. Con stock, pantalla en 2-4 h y batería en 1-2 h si la reservás con seña; para otras fallas confirmamos el plazo antes de empezar.",
    duration: "según el trabajo",
  },
  {
    title: "Control de calidad + garantía",
    description: "Hacemos pruebas funcionales, test de carga completa y estabilidad térmica.",
    duration: "20 min",
  },
];

const faults = [
  {
    chip: "Pantalla",
    Icon: FaMobileAlt,
    symptom: "Pantalla con líneas, manchas o táctil que falla",
    description:
      "Líneas, manchas negras o táctil que no responde. Cambiamos el módulo completo y antes te decimos si el repuesto es LCD o AMOLED.",
    facts: [["Tiempo, con módulo en stock", "2 a 4 h"], ["Precio Moto E / G", `desde ${formatArsPrice(SCREEN_G.from)}`]],
    next: "Es urgente si aparecen zonas negras o el táctil deja de responder. Mandanos el modelo exacto y una foto.",
    link: { href: "/reparaciones/cambio-pantalla-caba", label: "Cambio de pantalla en CABA: precio y detalles" },
  },
  {
    chip: "Batería",
    Icon: FaBatteryFull,
    symptom: "Batería que dura poco, se apaga o se hincha",
    description:
      "Dura menos de medio día, se apaga de golpe o calienta. Medimos el consumo antes de cambiarla y después probamos la autonomía.",
    facts: [["Tiempo, con seña y repuesto en stock", "1 a 2 h"], ["Precio Moto E / G", `desde ${formatArsPrice(BATTERY_G.from)}`]],
    next: "Si la tapa se levantó, apagalo y no lo cargues: la batería está hinchada.",
    link: { href: "/reparaciones/cambio-bateria-caba", label: "Cambio de batería en CABA: precio y detalles" },
  },
  {
    chip: "No carga",
    Icon: FaBolt,
    symptom: "No carga o el USB-C hace falso contacto",
    description:
      "Carga solo en una posición o dejó de prender. Revisamos cable, cargador y puerto antes de decidir si hay que cambiar el pin o el flex de carga.",
    facts: [["Tiempo, si es el pin o el flex", "1 a 3 h"], ["Precio, según modelo", formatRange(CHARGING_PORT_PRICE)]],
    next: "No fuerces el conector. Si la falla está en la placa, lleva más tiempo.",
    link: { href: "/reparaciones/cambio-pin-carga-caba", label: "Cambio de pin de carga en CABA: precio y detalles" },
  },
  {
    chip: "Se mojó o no prende",
    Icon: FaMicrochip,
    symptom: "Queda en el logo, se reinicia o se mojó",
    description:
      "Queda en el logo, se reinicia o no prende después de un golpe o de mojarse. Puede ser batería, software o placa. El arreglo de placa lleva semanas y se confirma precio y plazo por escrito.",
    facts: [["Informe de placa", "hasta 72 h hábiles"], ["Revisión de placa", PLACA_REVISION_RANGE]],
    next: "Si se mojó, no lo cargues ni le des calor: traelo apagado cuanto antes. La revisión se descuenta si se repara.",
    link: { href: "/reparaciones/reparacion-placa-caba", label: "Reparación de placa en CABA: cómo trabajamos" },
  },
  {
    chip: "Cámara",
    Icon: FaCamera,
    symptom: "Cámara que no enfoca o lente partido",
    description:
      "Fotos borrosas o lente trasero partido. Cambiamos el módulo trasero o el frontal y ajustamos el foco, también en Edge 40 y 50 y en Moto G84 y G85.",
    facts: [["Tiempo, con repuesto en stock", "2 a 3 h"], ["Precio", "Por presupuesto"]],
    next: "Mandanos el modelo y una foto sacada con esa cámara.",
    link: { href: "/reparaciones/cambio-camara-caba", label: "Cambio de cámara en CABA: precio y detalles" },
  },
  {
    chip: "Botones y audio",
    Icon: FaWrench,
    symptom: "Botón, huella, micrófono o parlante que falla",
    description:
      "Reparamos botón de encendido y de volumen, flex del lector de huella, micrófono y parlante en las líneas Moto G y Edge.",
    facts: [["Tiempo, con repuesto en stock", "1 a 3 h"], ["Precio", "Por presupuesto"]],
    next: "Contanos qué falla y desde cuándo, con el modelo exacto.",
    link: null,
  },
];

// Trabajo, plazo y precio por línea, para el modelo que no está en la tabla.
const rangeRows = [
  ["Pantalla Moto E / G", "2 a 4 h", formatRange(SCREEN_G)],
  ["Pantalla Edge (pOLED)", "2 a 4 h", formatRange(SCREEN_EDGE)],
  ["Pantalla Razr (plegable)", "plazo a confirmar según repuesto", formatRange(SCREEN_RAZR)],
  ["Batería Moto E / G", "1 a 2 h con seña", formatRange(BATTERY_G)],
  ["Batería Edge / Razr", "plazo según modelo", formatRange(BATTERY_EDGE)],
  ["Pin de carga USB-C", "1 a 3 h", formatRange(CHARGING_PORT_PRICE)],
  ["Revisión técnica, sin placa", "plazo a confirmar al ingreso", "$25.000"],
  ["Revisión de placa", "informe en hasta 72 h hábiles", PLACA_REVISION_RANGE],
];

const faq = [
  {
    question: "¿Es un servicio oficial Motorola?",
    answer:
      "No. Team Celular es un taller independiente de CABA, no un service oficial ni autorizado de Motorola. Si tu equipo está en garantía de fábrica, consultá primero con Motorola o con el comercio donde lo compraste. Fuera de garantía, te pasamos por escrito diagnóstico, repuesto, plazo y cobertura antes de reparar.",
  },
  {
    question: "¿Cuánto tarda el cambio de pantalla de un Motorola Moto G?",
    answer:
      "Entre 2 y 4 horas en la mayoría de modelos de la línea G. Si el marco o el sensor de huellas está integrado al módulo, puede tomar algo más. Confirmamos tiempo exacto al ingreso.",
  },
  {
    question: "¿Qué diferencia hay entre pantalla original, AMOLED compatible y LCD?",
    answer:
      "La opción correcta depende del modelo. En equipos Edge o Moto G con AMOLED, cambiar de tecnología puede afectar brillo, color, consumo o respuesta táctil. Antes de instalar informamos qué repuesto hay disponible y qué resultado podés esperar.",
  },
  {
    question: "¿Trabajan Motorola Edge con pantalla curva?",
    answer:
      "Sí. Confirmamos el modelo y la variante de Edge antes de cotizar: el módulo y el procedimiento cambian según la pantalla. En equipos con pantalla curva, evaluamos también el marco y el daño antes de confirmar la reparación.",
  },
  {
    question: "¿El Moto G14/G24 tiene problemas frecuentes de pin de carga?",
    answer:
      "Que un Moto G14 o G24 no cargue no confirma una falla del pin ni que la carga rápida la haya causado. Revisamos el cable, el cargador y la conexión USB-C; después comprobamos el pin y el flex según el síntoma.",
  },
  {
    question: "¿La garantía cubre trabajo y repuesto?",
    answer: MULTIBRAND_WARRANTY_MESSAGE,
  },
  {
    question: "¿Reparan Motorola con daño por agua?",
    answer:
      "Sí. Hacemos apertura técnica, limpieza y diagnóstico de corrosión en laboratorio. No enchufes ni cargues el equipo antes de traerlo: eso puede agravar el daño en la placa.",
  },
  {
    question: "¿Cuánto cuesta el diagnóstico si no avanzo con la reparación?",
    answer:
      `La revisión técnica cuesta $25.000; la revisión de placa cuesta de ${PLACA_REVISION_RANGE} y su informe se entrega en hasta 72 horas hábiles. Informamos el costo antes de abrir el equipo y se descuenta si aceptás la reparación. Si requiere arreglo de placa, lleva semanas y confirmamos precio y plazo por escrito.`,
  },
  {
    question: "¿Atienden todos los modelos de Motorola?",
    answer:
      "Atendemos toda la línea Moto G (G04 a G85), Edge (20 a 60), Moto E, Razr y ThinkPhone. Para modelos muy antiguos confirmamos disponibilidad de repuesto antes de ingresar el equipo.",
  },
];

export default function MotorolaRepairGuidePage() {
  return (
    <>
    <div className="flex w-full justify-center px-4 py-8 sm:py-12">
      <ArticleSchema
        title="Reparación de Motorola en Buenos Aires | Servicio Técnico Team Celular"
        description="Guía completa para reparar Motorola en CABA con diagnóstico profesional, repuestos de calidad."
        publishedTime="2026-05-08T00:00:00Z"
        modifiedTime={MODIFIED_TIME}
        about={[
          "reparación de Motorola en Buenos Aires",
          "servicio técnico Motorola en CABA",
          "reparación de Moto G",
          "reparación de Motorola Edge",
          "cambio de pantalla, batería y USB-C Motorola",
        ]}
        image="https://teamcelular.com/opengraph-image.png"
        url={PAGE_URL}
      />

      <article className="w-full max-w-6xl space-y-14">
        <BreadcrumbJsonLd
          items={[
            { name: "Inicio", url: `${SITE_URL}/` },
            { name: "Guías", url: `${SITE_URL}/guias` },
            { name: "Reparación de Motorola", url: PAGE_URL },
          ]}
        />

        {/* Cabecera corta: en un teléfono el selector de modelo entra en la primera pantalla. */}
        <div className="relative space-y-5">
          <nav className="flex items-center gap-2 pr-14 text-sm lg:pr-0 text-tc-graphite dark:text-tc-ash">
            <Link href="/" className="transition hover:text-tc-link-ink dark:hover:text-tc-link">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/guias" className="transition hover:text-tc-link-ink dark:hover:text-tc-link">
              Guías
            </Link>
            <span>/</span>
            <span className="font-semibold text-tc-charcoal dark:text-tc-silk">
              Reparación Motorola
            </span>
          </nav>

          <header className="space-y-4 lg:pr-36">
            <h1 className="text-[clamp(2rem,6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-tc-silk">
              Reparación de Motorola en Buenos Aires
            </h1>
            <p className="max-w-[65ch] text-base leading-relaxed text-tc-ash sm:text-lg">
              Servicio técnico independiente de Motorola en CABA, no service oficial. Pantalla Moto E / G desde {formatArsPrice(SCREEN_G.from)},
              en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032).
            </p>
            <TrackedCtaLink
              href="https://wa.me/5491151034595?text=Hola%20Team%20Celular%2C%20quiero%20consultar%20por%20la%20reparaci%C3%B3n%20de%20mi%20Motorola.%20Modelo%3A"
              ctaName="motorola_guide_top_whatsapp"
              ctaLocation="motorola_guide_top"
              ctaVariant="whatsapp"
              external
              className="tc-btn tc-btn-primary"
            >
              Consultar por WhatsApp
            </TrackedCtaLink>
          </header>
          <BrandMark>
            <SiMotorola />
          </BrandMark>
        </div>

        {/* !mt-8 y la firma debajo de la tarjeta: a 375 px el selector queda sobre la barra fija. */}
        <section id="costos-reparacion-motorola" className="!mt-8 scroll-mt-24 space-y-6">
          <div className="rounded-[28px] bg-tc-charcoal">
            <h2 className="px-6 pt-6 text-xl font-semibold text-tc-silk sm:text-2xl md:px-8">
              ¿Cuánto sale cambiar la pantalla de cada Motorola?
            </h2>
            <ModelPriceQuote
              brand="Motorola"
              hint="Si no sabés cuál es: Ajustes → Acerca del teléfono → Modelo. Si tu Motorola no figura, consultanos."
              models={MODEL_PRICES.map((row) => ({
                name: row.model,
                prices: SERVICES.map(([service, label]) => {
                  const price = row[service];
                  return {
                    label,
                    value: price ? `desde ${formatArsPrice(price.from)}` : null,
                    note: price ? `${otherPaymentsLabel(price.from)} · dato de ${formatPriceMonth(price.month)}` : undefined,
                  };
                }),
              }))}
              ctaPrefix="motorola_model_price"
              ctaLocation="motorola_guide_prices"
            />
            <div className="space-y-4 px-6 pb-6 md:px-8">
              <TrackedCtaLink
                href={`https://wa.me/5491151034595?text=${encodeURIComponent(
                  "Hola Team Celular, quiero cotizar una reparación de Motorola. Modelo y falla:"
                )}`}
                ctaName="motorola_price_whatsapp"
                ctaLocation="motorola_guide_hero"
                ctaVariant="whatsapp"
                external
                className="tc-btn tc-btn-ghost"
              >
                Consultar precio de mi Motorola
              </TrackedCtaLink>
              <p className="text-sm leading-6 text-tc-ash">
                Confirmamos repuesto, precio y plazo antes de reparar. Pantalla en 2 a 4 horas si hay stock. {INSTALLMENTS_MESSAGE}
              </p>
              <ScreenQuoteDetails />
            </div>
          </div>

          <GuideByline modifiedTime={MODIFIED_TIME} />

          <DataBand
            label={`Último precio cobrado · ${MODEL_SCREEN_PRICES_PERIOD} · Pesos argentinos`}
            title="Pantalla y batería de Motorola, modelo por modelo"
          >
            <p className="text-sm">
              {MODEL_PRICES.length} modelos. Cada valor es lo último que cobramos por ese trabajo, con el mes de la orden debajo.
              Tomalo como precio &quot;desde&quot;: la calidad del repuesto y el stock pueden cambiarlo. Deslizá la lista para verlos todos.
            </p>
            <div
              role="region"
              aria-label="Tabla de precios de Motorola por modelo"
              tabIndex={0}
              className="max-h-[26rem] overflow-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-tc-link-ink"
            >
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Precio de cambio de pantalla y batería de Motorola por modelo en CABA, {MODEL_SCREEN_PRICES_PERIOD}
                </caption>
                <thead className="sticky top-0 bg-tc-silk">
                  <tr>
                    <th scope="col" className="border-b border-tc-steel py-2 pr-2 align-bottom font-semibold">Modelo</th>
                    {SERVICES.map(([service, , column]) => (
                      <th key={service} scope="col" className="border-b border-tc-steel py-2 pr-2 align-bottom font-semibold last:pr-0">{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-tc-line">
                  {MODEL_PRICES.map((row) => (
                    <tr key={row.model}>
                      <th scope="row" className="py-2.5 pr-2 align-top font-semibold">{row.model}</th>
                      {SERVICES.map(([service]) => {
                        const price = row[service];
                        return (
                          <td key={service} className="py-2.5 pr-2 align-top tabular-nums last:pr-0">
                            {price ? (
                              <>
                                {formatArsPrice(price.from)}
                                <span className="block whitespace-pre-line text-xs">{otherPaymentsLabel(price.from, price.from, "3 cuotas")}</span>
                                <span className="block text-xs text-tc-graphite">{price.month.split("-").reverse().join("/")}</span>
                              </>
                            ) : (
                              <span className="text-tc-graphite">Consultar</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              Donde dice Consultar, no cerramos ninguna orden de ese trabajo de {MODEL_SCREEN_PRICES_PERIOD}.
              Precios confirmados por el taller el {MODEL_PRICES_CONFIRMED_ON}.
            </p>
          </DataBand>

          <div className="space-y-4 pt-8">
            <h2 className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-tc-silk">
              ¿Cuánto cuesta reparar un Motorola en CABA?
            </h2>
            <p className="text-[15px] leading-relaxed text-tc-ash">
              Si tu modelo no está en la tabla, estos son los rangos por línea, vigentes al {PRICES_UPDATED_LABEL}.
              El número exacto lo confirmamos antes de reparar.
            </p>
            <table className="w-full border-collapse text-left text-[15px]">
              <caption className="sr-only">
                Precios de reparación de Motorola en CABA por línea, vigentes al {PRICES_UPDATED_LABEL}
              </caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Trabajo y plazo</th>
                  <th scope="col">Precio en pesos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tc-smoke border-y border-tc-smoke">
                {rangeRows.map(([work, time, price]) => (
                  <tr key={work}>
                    <th scope="row" className="py-3 pr-4 align-top font-semibold text-tc-silk">
                      {work}
                      <span className="block text-sm font-normal text-tc-ash">{time}</span>
                    </th>
                    <td className="py-3 text-right align-top font-semibold tabular-nums text-tc-silk">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm leading-6 text-tc-ash">
              Informamos el costo de la revisión antes de abrir el equipo. Si reparás, ese monto se descuenta del trabajo.
            </p>
            <TrackedCtaLink
              ctaName="motorola_price_table_budget"
              ctaLocation="motorola_guide_prices"
              ctaVariant="primary"
              href="/presupuesto-reparacion#solicitar-presupuesto"
              className="tc-btn tc-btn-primary"
            >
              Pedir presupuesto exacto para mi Motorola
            </TrackedCtaLink>
          </div>
        </section>

        <section aria-labelledby="fallas-motorola" className="space-y-6">
          <h2 id="fallas-motorola" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-tc-silk">
            ¿Qué hacer según la falla del Motorola?
          </h2>
          <ChoicePanels
            title="¿Qué le pasa a tu Motorola?"
            legend="Tocá la falla"
            name="falla-motorola"
            options={faults.map((fault) => ({
              label: fault.chip,
              panel: <FaultPanel fault={fault} />,
            }))}
          />
        </section>

        <BrandWorkshopNotes brand="Motorola" workshop={BRAND_WORKSHOPS.motorola} />

        <AuthorByline updatedLabel={formatGuideDate(MODIFIED_TIME)} className="mt-6" />

        <section aria-labelledby="donde-reparar" className="space-y-5">
          <h2 id="donde-reparar" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-tc-silk">
            ¿Dónde reparar un Motorola en Buenos Aires?
          </h2>
          <p className="max-w-[65ch] text-[17px] leading-relaxed text-tc-ash">
            Team Celular repara Motorola en dos sucursales de CABA: Paraguay 2451, Recoleta, y Amenábar 2032, Belgrano.
            Somos un servicio técnico independiente, no un centro oficial de Motorola.
            Con repuesto en stock, pantalla, batería o carga USB-C salen en 1 a 4 horas según el trabajo.
          </p>
          <p className="max-w-[65ch] text-[17px] leading-relaxed text-tc-ash">
            ¿El service oficial ya te pasó un presupuesto?{" "}
            <Link href="/guias/presupuesto-service-oficial-segunda-opinion" className="tc-link font-semibold">
              Cómo pedir una segunda opinión
            </Link>
          </p>
          <ul aria-label="Sucursales para reparar tu Motorola" className="divide-y divide-tc-smoke border-y border-tc-smoke">
            {BRANCHES.map((branch) => (
              <li key={branch.slug} className="flex flex-wrap items-center justify-between gap-x-6 py-2">
                <Link href={branch.url} className="tc-link inline-flex min-h-11 items-center font-semibold">
                  {branch.shortName}: {branch.street}
                </Link>
                <a href={`tel:${branch.phone.replace(/[^+\d]/g, "")}`} className="tc-link inline-flex min-h-11 items-center text-sm">
                  Teléfono: {branch.phone}
                </a>
                <a href={branch.mapUrl} className="tc-link inline-flex min-h-11 items-center text-sm">
                  Cómo llegar a {branch.shortName}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <GoogleReviewsAPI />

        <details className="group border-y border-tc-smoke py-6">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-link [&::-webkit-details-marker]:hidden"><div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.1] text-tc-silk">
              Servicio técnico de Motorola: del diagnóstico a la entrega
            </h2>
            <p className="mt-2 text-lg text-tc-ash">
              Confirmamos la falla antes de tocar el equipo
            </p>
          </div><span aria-hidden className="text-3xl text-tc-ash group-open:rotate-45">+</span></summary>
          <div className="mt-6"><RepairWorkNotes notes={workNotes} /></div>
        </details>

        <section aria-labelledby="preguntas-motorola" className="space-y-6">
          <h2 id="preguntas-motorola" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-tc-silk">
            Preguntas frecuentes sobre reparación de Motorola
          </h2>
          <RepairFaqList items={faq} />
        </section>

        <GuideInterlinkSection currentGuide="/guias/reparacion-motorola-buenos-aires" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Reparación de Motorola en Buenos Aires",
              description:
                "Servicio técnico especializado en Motorola con diagnóstico profesional, repuestos de calidad en CABA.",
              provider: { "@id": `${SITE_URL}#organization` },
              // Rango y catalogo salen de repairPrices: un unico lugar donde el precio
              // visible y el structured data no pueden divergir.
              priceRange: `ARS ${priceRangeOf(BRAND_REPAIR_PRICES.motorola).low.toLocaleString("es-AR")}-${priceRangeOf(BRAND_REPAIR_PRICES.motorola).high.toLocaleString("es-AR")}`,
              ...buildPriceOffers(BRAND_REPAIR_PRICES.motorola, "Motorola"),
              areaServed: {
                "@type": "City",
                name: "Buenos Aires",
              },
            }),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            }),
          }}
        />
      </article>
    </div>
      <ClosingCta title="Pedí el precio para tu Motorola" text="Contanos modelo y falla. Te confirmamos precio, repuesto y plazo antes de abrirlo.">
        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="guide_next_budget_reparacion_motorola_buenos_aires" ctaLocation="guide_article_interlink" ctaVariant="primary" className="tc-btn tc-btn-primary">
          Pedir presupuesto
        </TrackedCtaLink>
        <BranchWhatsAppButton ctaName="guide_next_whatsapp_reparacion_motorola_buenos_aires" ctaLocation="guide_article_interlink" message="Hola Team Celular, leí la guía de Motorola y quiero una consulta. Modelo: __. Falla: __." className="tc-btn tc-btn-ghost">
          Consultar por WhatsApp
        </BranchWhatsAppButton>
      </ClosingCta>
    </>
  );
}
