import Link from "next/link";
import type { Metadata } from "next";
import ArticleSchema from "@/components/seo/ArticleSchema";
import AuthorByline from "@/components/seo/AuthorByline";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import GuideInterlinkSection from "@/components/seo/GuideInterlinkSection";
import { INSTALLMENTS_MESSAGE, MULTIBRAND_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import {
  FaBatteryFull,
  FaBolt,
  FaCamera,
  FaCheckCircle,
  FaMobileAlt,
  FaMicrochip,
  FaShieldAlt,
  FaTools,
  FaWrench,
} from "react-icons/fa";
import GuideByline, { formatGuideDate } from "@/components/seo/GuideByline";
import ScreenQuoteDetails from "@/components/repairs/ScreenQuoteDetails";
import ModelPriceQuote from "@/components/repairs/ModelPriceQuote";
import RepairFaqList from "@/components/repairs/RepairFaqList";
import ChoicePanels from "@/components/guides/ChoicePanels";
import { DataBand } from "@/components/seo/InfoGuidePage";
import {
  MODEL_PRICES_CONFIRMED_ON,
  MODEL_SCREEN_PRICES_PERIOD,
  XIAOMI_BATTERY_PRICES,
  XIAOMI_SCREEN_PRICES,
  formatPriceMonth,
  mergeModelPrices,
  type ModelPriceService,
} from "@/lib/modelScreenPrices";
import BrandWorkshopNotes from "@/components/seo/BrandWorkshopNotes";
import { BRAND_WORKSHOPS } from "@/lib/workshopStats";
import { BRANCHES } from "@/lib/businessProfile";
import { BRAND_REPAIR_PRICES, CHARGING_PORT_PRICE, PLACA_REVISION_PRICE, PRICES_UPDATED_LABEL, buildPriceOffers, formatArsPrice, priceRangeOf } from "@/lib/repairPrices";

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const PAGE_PATH = "/guias/reparacion-xiaomi-buenos-aires";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

// Los rangos salen de repairPrices.ts, la misma fuente que el meta y el JSON-LD.
const [SCREEN_REDMI, SCREEN_OLED, BATTERY_REDMI, BATTERY_HIGH] = BRAND_REPAIR_PRICES.xiaomi;
const formatRange = (price: { from: number; to: number }) =>
  `${formatArsPrice(price.from)} a ${formatArsPrice(price.to)}`;

// Una fila por modelo: la usan el selector de arriba y la tabla.
const MODEL_PRICES = mergeModelPrices({
  pantalla: XIAOMI_SCREEN_PRICES,
  "batería": XIAOMI_BATTERY_PRICES,
});
// Reparación, cómo se nombra en el selector y cómo titula su columna.
const SERVICES: [ModelPriceService, string, string][] = [
  ["pantalla", "Cambio de pantalla", "Pantalla"],
  ["batería", "Cambio de batería", "Batería"],
];

// Una sola fecha para metadata, schema y las dos firmas visibles.
const MODIFIED_TIME = "2026-12-03T00:00:00Z";

export const metadata: Metadata = {
  title: "Servicio Técnico Xiaomi, Redmi y POCO en CABA | Precios",
  description:
    `Servicio técnico Xiaomi, Redmi y POCO en Recoleta y Belgrano. Pantalla desde ${formatArsPrice(BRAND_REPAIR_PRICES.xiaomi[0].from)} y batería desde ${formatArsPrice(BRAND_REPAIR_PRICES.xiaomi[2].from)}, en 2-4 h.`,
  keywords: [
    "reparacion xiaomi buenos aires",
    "service xiaomi caba",
    "reparar redmi note",
    "reparacion poco argentina",
    "cambio pantalla xiaomi",
    "cambio bateria xiaomi",
    "reparacion pin de carga xiaomi",
    "reparar placa xiaomi",
    "tecnico xiaomi recoleta",
    "servicio tecnico redmi y poco",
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
    title: "Reparación de Xiaomi, Redmi y POCO en Buenos Aires, CABA | Team Celular",
    description:
      "Team Celular, Paraguay 2451 Recoleta. Pantalla, batería y carga según modelo, stock y falla. Xiaomi, Redmi y POCO.",
    type: "article",
    url: PAGE_URL,
    locale: "es_AR",
    images: [
      {
        url: "https://teamcelular.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Servicio técnico para Xiaomi Redmi y POCO en Team Celular",
      },
    ],
    publishedTime: "2026-03-12T00:00:00Z",
    modifiedTime: MODIFIED_TIME,
    section: "Guias Tecnicas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicio técnico Xiaomi, Redmi y POCO en CABA | Team Celular",
    description:
      "Team Celular, Paraguay 2451 Recoleta. Pantalla y batería según modelo y stock. Xiaomi, Redmi y POCO.",
    images: ["https://teamcelular.com/opengraph-image.png"],
  },
};

const processSteps = [
  {
    title: "Recepción con checklist funcional",
    description:
      "Revisamos estado general, táctil, cámaras, conectividad, carga y temperatura para detectar síntomas iniciales antes de abrir el equipo.",
    duration: "15 min",
    Icon: FaMobileAlt,
  },
  {
    title: "Diagnóstico de consumo y placa",
    description:
      "Medimos consumo y alimentación para distinguir batería, módulo de carga o placa. Si requiere revisión de placa, el informe tarda hasta 72 horas hábiles; el arreglo lleva semanas y se presupuesta por separado.",
    duration: "según la falla",
    Icon: FaTools,
  },
  {
    title: "Reparación según familia Xiaomi",
    description:
      "Reparamos según el modelo y el presupuesto aprobado. Pantalla en 2-4 h y batería en 1-2 h con repuesto en stock; para otros trabajos confirmamos el plazo por escrito.",
    duration: "según el trabajo",
    Icon: FaWrench,
  },
  {
    title: "Pruebas y cobertura del trabajo",
    description:
      "Verificamos carga rápida, consumo en reposo, red móvil, cámaras y audio antes de entregarte el equipo.",
    duration: "20 min",
    Icon: FaCheckCircle,
  },
];

const faults = [
  {
    chip: "Pantalla",
    Icon: FaMobileAlt,
    symptom: "Pantalla con líneas, manchas o táctil que falla",
    description:
      "Líneas, manchas negras o táctil que no responde. Cambiamos el módulo completo y antes te decimos si el repuesto es AMOLED o IPS.",
    facts: [["Tiempo, con módulo en stock", "2 a 4 h"], ["Precio Redmi y POCO", `desde ${formatArsPrice(SCREEN_REDMI.from)}`]],
    next: "Es urgente si aparecen zonas negras o el táctil deja de responder. Mandanos el modelo exacto y una foto.",
    link: { href: "/reparaciones/cambio-pantalla-caba", label: "Cambio de pantalla en CABA: precio y detalles" },
  },
  {
    chip: "Batería",
    Icon: FaBatteryFull,
    symptom: "Batería que dura poco, se apaga o calienta",
    description:
      "Se descarga rápido, se apaga sola o rinde menos con uso intenso. Medimos el consumo antes de cambiarla.",
    facts: [["Tiempo, con repuesto en stock", "1 a 2 h"], ["Precio Redmi y POCO", `desde ${formatArsPrice(BATTERY_REDMI.from)}`]],
    next: "Si se hinchó o levantó la tapa, apagalo y no lo cargues.",
    link: { href: "/reparaciones/cambio-bateria-caba", label: "Cambio de batería en CABA: precio y detalles" },
  },
  {
    chip: "No carga",
    Icon: FaBolt,
    symptom: "No carga rápido o el USB-C hace falso contacto",
    description:
      "Carga solo en una posición o perdió la carga rápida. Revisamos cable, módulo USB-C, batería y líneas de carga de la placa para encontrar la causa.",
    facts: [["Tiempo, si es el módulo de carga", "2 a 3 h"], ["Precio, según modelo", formatRange(CHARGING_PORT_PRICE)]],
    next: "No fuerces el conector. Traé también el cargador y el cable.",
    link: { href: "/reparaciones/cambio-pin-carga-caba", label: "Cambio de pin de carga en CABA: precio y detalles" },
  },
  {
    chip: "Se mojó o no prende",
    Icon: FaMicrochip,
    symptom: "Queda en el logo, se reinicia o se mojó",
    description:
      "Queda en el logo, se reinicia, no prende o se quedó sin red después de una caída o de mojarse. Puede ser software, memoria, batería o placa. El arreglo de placa lleva semanas y se confirma precio y plazo por escrito.",
    facts: [["Informe de placa", "hasta 72 h hábiles"], ["Revisión de placa", formatArsPrice(PLACA_REVISION_PRICE)]],
    next: "Si se mojó, no lo cargues ni le des calor: traelo apagado cuanto antes. La revisión se descuenta si se repara.",
    link: { href: "/reparaciones/reparacion-placa-caba", label: "Reparación de placa en CABA: cómo trabajamos" },
  },
  {
    chip: "Cámara",
    Icon: FaCamera,
    symptom: "Cámara que no enfoca o saca borroso",
    description:
      "Reparamos o cambiamos el módulo trasero o el frontal para recuperar enfoque, nitidez y estabilización en fotos y video.",
    facts: [["Tiempo, con repuesto en stock", "2 a 4 h"], ["Precio", "Por presupuesto"]],
    next: "Mandanos el modelo y una foto sacada con esa cámara.",
    link: { href: "/reparaciones/cambio-camara-caba", label: "Cambio de cámara en CABA: precio y detalles" },
  },
  {
    chip: "Audio",
    Icon: FaShieldAlt,
    symptom: "Parlante bajo, sonido distorsionado o micrófono que falla",
    description:
      "Audio bajo o distorsionado, o no te escuchan en las llamadas. Al terminar probamos grabación y reproducción.",
    facts: [["Tiempo, con repuesto en stock", "2 a 3 h"], ["Precio", "Por presupuesto"]],
    next: "Contanos si falla en llamadas, en altavoz o en los dos.",
    link: { href: "/reparaciones/reparacion-audio-celular-caba", label: "Reparación de audio en CABA: precio y detalles" },
  },
];

// Trabajo, plazo y precio por línea, para el modelo que no está en la tabla.
const rangeRows = [
  ["Pantalla Redmi, Redmi Note y POCO", "2 a 4 h", formatRange(SCREEN_REDMI)],
  ["Pantalla OLED Xiaomi 13, 14, 15 y POCO alta gama", "2 a 4 h", formatRange(SCREEN_OLED)],
  ["Batería Redmi, Redmi Note y POCO", "1 a 2 h", formatRange(BATTERY_REDMI)],
  ["Batería alta gama", "1 a 2 h", formatRange(BATTERY_HIGH)],
  ["Pin de carga USB-C", "2 a 3 h", formatRange(CHARGING_PORT_PRICE)],
  ["Revisión técnica, sin placa", "plazo a confirmar al ingreso", "$15.000 a $25.000"],
  ["Revisión de placa", "informe en hasta 72 h hábiles", formatArsPrice(PLACA_REVISION_PRICE)],
];

const faq = [
  {
    question: "¿Es un servicio oficial Xiaomi?",
    answer:
      "No somos un centro oficial Xiaomi. Somos un laboratorio técnico independiente en CABA y detallamos por escrito diagnóstico, repuesto, tiempo estimado y garantía antes de avanzar.",
  },
  {
    question: "¿Cuánto tarda reparar un Xiaomi con pantalla rota?",
    answer:
      "En casos estándar tarda entre 2 y 4 horas. Si el golpe afectó el marco o los sensores, puede extenderse para garantizar un armado correcto.",
  },
  {
    question: "¿Qué diferencia hay entre pantalla AMOLED, IPS original y compatible?",
    answer:
      "El tipo correcto depende del modelo. Una pantalla distinta puede cambiar brillo, color, consumo, tasa de refresco o respuesta táctil. Antes de instalar te informamos qué opción hay, su calidad y qué funciones conserva.",
  },
  {
    question: "¿Reparan celulares Redmi y POCO también?",
    answer:
      "Sí. Trabajamos Xiaomi 12 a 15, Redmi, Redmi Note y POCO F, X, M y C, con procedimiento técnico ajustado a cada modelo y tipo de falla.",
  },
  {
    question: "¿Reparan Redmi Note 12, Note 13 y Note 14?",
    answer:
      "Sí. Trabajamos la línea Redmi Note y confirmamos el código exacto del equipo antes de cotizar pantalla, batería o módulo USB-C, porque un mismo nombre comercial puede tener variantes de hardware.",
  },
  {
    question: "¿Reparan POCO X6, F6 y otros modelos POCO?",
    answer:
      "Sí. Diagnosticamos POCO X, F, M y C según disponibilidad de repuesto. Revisamos especialmente carga, temperatura, batería, pantalla y placa en equipos de uso intensivo.",
  },
  {
    question: "¿Qué incluye la garantía?",
    answer: MULTIBRAND_WARRANTY_MESSAGE,
  },
  {
    question: "¿Cuánto cuesta el diagnóstico si no hago la reparación?",
    answer:
      "La revisión técnica va de $15.000 a $25.000, según la falla; la revisión de placa cuesta $45.000 y su informe se entrega en hasta 72 horas hábiles. Informamos el costo antes de abrir el equipo y se descuenta si aceptás la reparación. Si requiere arreglo de placa, lleva semanas y confirmamos precio y plazo por escrito.",
  },
];

export default function XiaomiRepairGuidePage() {
  return (
    <div className="flex w-full justify-center px-4 py-8 sm:py-12">
      <ArticleSchema
        title="Reparacion de Xiaomi en Buenos Aires | Servicio Tecnico Team Celular"
        description="Reparación de Xiaomi, Redmi y POCO con informe de revisión de placa en hasta 72 horas hábiles, arreglo por presupuesto."
        publishedTime="2026-03-12T00:00:00Z"
        modifiedTime={MODIFIED_TIME}
        about={[
          "reparacion de Xiaomi en Buenos Aires",
          "service tecnico Xiaomi en CABA",
          "reparacion de Redmi Note",
          "reparacion de celulares POCO",
          "cambio de pantalla, bateria y USB-C Xiaomi",
        ]}
        image="https://teamcelular.com/opengraph-image.png"
        url={PAGE_URL}
      />

      <article className="w-full max-w-6xl space-y-14">
        <BreadcrumbJsonLd
          items={[
            { name: "Inicio", url: `${SITE_URL}/` },
            { name: "Guias", url: `${SITE_URL}/guias` },
            { name: "Reparacion de Xiaomi", url: PAGE_URL },
          ]}
        />

        {/* Cabecera corta: en un teléfono el selector de modelo entra en la primera pantalla. */}
        <div className="space-y-5">
          <nav className="flex items-center gap-2 text-sm text-slate-600 dark:text-[#86868b]">
            <Link href="/" className="transition hover:text-primary dark:hover:text-secondary">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/guias" className="transition hover:text-primary dark:hover:text-secondary">
              Guías
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-900 dark:text-[#f5f5f7]">
              Reparación Xiaomi
            </span>
          </nav>

          <header className="space-y-4">
            <h1 className="text-[clamp(2rem,6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-[#f5f5f7]">
              Reparación de Xiaomi, Redmi y POCO en Buenos Aires
            </h1>
            <p className="max-w-[65ch] text-base leading-relaxed text-[#a1a1a6] sm:text-lg">
              Taller independiente, no service oficial de Xiaomi. Pantalla Redmi y POCO desde {formatArsPrice(SCREEN_REDMI.from)},
              en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032).
            </p>
          </header>
        </div>

        {/* !mt-8 y la firma debajo de la tarjeta: a 375 px el selector queda sobre la barra fija. */}
        <section id="costos-reparacion-xiaomi" className="!mt-8 scroll-mt-24 space-y-6">
          <div className="rounded-[28px] bg-[#1d1d1f]">
            <h2 className="px-6 pt-6 text-xl font-semibold text-[#f5f5f7] sm:text-2xl md:px-8">
              ¿Cuánto sale cambiar la pantalla de un Xiaomi?
            </h2>
            <ModelPriceQuote
              brand="Xiaomi"
              hint={`Están los modelos con una reparación cobrada de ${MODEL_SCREEN_PRICES_PERIOD}. Si el tuyo no figura, consultanos.`}
              models={MODEL_PRICES.map((row) => ({
                name: row.model,
                prices: SERVICES.map(([service, label]) => {
                  const price = row[service];
                  return {
                    label,
                    value: price ? `desde ${formatArsPrice(price.from)}` : null,
                    note: price ? `dato de ${formatPriceMonth(price.month)}` : undefined,
                  };
                }),
              }))}
              ctaPrefix="xiaomi_model_price"
              ctaLocation="xiaomi_guide_prices"
            />
            <div className="space-y-4 px-6 pb-6 md:px-8">
              <TrackedCtaLink
                href={`https://wa.me/5491151034595?text=${encodeURIComponent(
                  "Hola Team Celular, quiero cotizar una reparación de Xiaomi. Modelo y falla:"
                )}`}
                ctaName="xiaomi_price_whatsapp"
                ctaLocation="xiaomi_guide_hero"
                ctaVariant="whatsapp"
                external
                className="tc-btn tc-btn-ghost"
              >
                Consultar precio de mi Xiaomi
              </TrackedCtaLink>
              <p className="text-sm leading-6 text-[#a1a1a6]">
                Confirmamos repuesto, precio y plazo antes de reparar. Pantalla en 2 a 4 horas si hay stock. {INSTALLMENTS_MESSAGE}
              </p>
              <ScreenQuoteDetails />
            </div>
          </div>

          <GuideByline modifiedTime={MODIFIED_TIME} />

          <DataBand
            label={`Último precio cobrado · ${MODEL_SCREEN_PRICES_PERIOD} · Pesos argentinos`}
            title="Pantalla y batería de Xiaomi, Redmi y POCO, modelo por modelo"
          >
            <p className="text-sm">
              {MODEL_PRICES.length} modelos. Cada valor es lo último que cobramos por ese trabajo, con el mes de la orden debajo.
              Tomalo como precio &quot;desde&quot;: la calidad del repuesto y el stock pueden cambiarlo.
            </p>
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Precio de cambio de pantalla y batería de Xiaomi, Redmi y POCO por modelo en CABA, {MODEL_SCREEN_PRICES_PERIOD}
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="border-b border-[#86868b] py-2 pr-2 align-bottom font-semibold">Modelo</th>
                  {SERVICES.map(([service, , column]) => (
                    <th key={service} scope="col" className="border-b border-[#86868b] py-2 pr-2 align-bottom font-semibold last:pr-0">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d2d2d7]">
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
                              <span className="block text-xs text-[#6e6e73]">{price.month.split("-").reverse().join("/")}</span>
                            </>
                          ) : (
                            <span className="text-[#6e6e73]">Consultar</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm">
              Donde dice Consultar, no cerramos ninguna orden de ese trabajo de {MODEL_SCREEN_PRICES_PERIOD}.
              Precios confirmados por el taller el {MODEL_PRICES_CONFIRMED_ON}.
            </p>
            <p className="text-sm">
              ¿Tenés un Redmi Note 13?{" "}
              <Link href="/reparaciones/xiaomi/redmi-note-13" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                Precios y fallas frecuentes del Redmi Note 13
              </Link>
            </p>
          </DataBand>

          <div className="space-y-4 rounded-[28px] bg-[#1d1d1f] p-6 md:p-8">
            <h2 className="text-xl font-semibold text-[#f5f5f7] sm:text-2xl">
              ¿Cuánto cuesta reparar un Xiaomi, Redmi o POCO en Buenos Aires?
            </h2>
            <p className="text-[15px] leading-relaxed text-[#a1a1a6]">
              Si tu modelo no está en la tabla, estos son los rangos por línea, vigentes al {PRICES_UPDATED_LABEL}.
              El número exacto lo confirmamos antes de reparar.
            </p>
            <table className="w-full border-collapse text-left text-[15px]">
              <caption className="sr-only">
                Precios de reparación de Xiaomi, Redmi y POCO en CABA por línea, vigentes al {PRICES_UPDATED_LABEL}
              </caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Trabajo y plazo</th>
                  <th scope="col">Precio en pesos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#333336] border-y border-[#333336]">
                {rangeRows.map(([work, time, price]) => (
                  <tr key={work}>
                    <th scope="row" className="py-3 pr-4 align-top font-semibold text-[#f5f5f7]">
                      {work}
                      <span className="block text-sm font-normal text-[#a1a1a6]">{time}</span>
                    </th>
                    <td className="py-3 text-right align-top font-semibold tabular-nums text-[#f5f5f7]">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm leading-6 text-[#a1a1a6]">
              Informamos el costo de la revisión antes de abrir el equipo. Si reparás, ese monto se descuenta del trabajo.
            </p>
            <TrackedCtaLink
              ctaName="xiaomi_price_table_budget"
              ctaLocation="xiaomi_guide_prices"
              ctaVariant="primary"
              href="/presupuesto-reparacion#solicitar-presupuesto"
              className="tc-btn tc-btn-primary"
            >
              Pedir presupuesto exacto para mi Xiaomi
            </TrackedCtaLink>
          </div>
        </section>

        <section aria-labelledby="fallas-xiaomi" className="space-y-6">
          <h2 id="fallas-xiaomi" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-[#f5f5f7]">
            ¿Qué hacer según la falla del Xiaomi?
          </h2>
          <ChoicePanels
            title="¿Qué le pasa a tu Xiaomi, Redmi o POCO?"
            legend="Tocá la falla"
            name="falla-xiaomi"
            options={faults.map((fault) => ({
              label: fault.chip,
              panel: (
                <>
                  <h3 className="flex items-center gap-3 text-xl font-semibold text-[#f5f5f7]">
                    <fault.Icon aria-hidden className="shrink-0 text-[#6aa6ff]" />
                    {fault.symptom}
                  </h3>
                  <p className="max-w-[65ch] leading-relaxed text-[#a1a1a6]">{fault.description}</p>
                  <dl className="flex flex-wrap gap-x-10 gap-y-4">
                    {fault.facts.map(([label, value]) => (
                      <div key={label} className="flex flex-col-reverse">
                        <dt className="mt-1 max-w-[14rem] text-sm leading-5 text-[#a1a1a6]">{label}</dt>
                        <dd className="text-2xl font-semibold tabular-nums text-[#f5f5f7]">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="max-w-[65ch] leading-relaxed text-[#f5f5f7]">{fault.next}</p>
                  <Link href={fault.link.href} className="tc-link inline-flex min-h-11 items-center font-semibold">
                    {fault.link.label}
                  </Link>
                </>
              ),
            }))}
          />
        </section>

        <BrandWorkshopNotes brand="Xiaomi, Redmi y POCO" workshop={BRAND_WORKSHOPS.xiaomi} />

        <AuthorByline updatedLabel={formatGuideDate(MODIFIED_TIME)} className="mt-6" />

        <section aria-labelledby="donde-reparar" className="space-y-5">
          <h2 id="donde-reparar" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-[#f5f5f7]">
            ¿Dónde reparar un Xiaomi, Redmi o POCO en Buenos Aires?
          </h2>
          <p className="max-w-[65ch] text-[17px] leading-relaxed text-[#a1a1a6]">
            Team Celular repara Xiaomi, Redmi y POCO en dos sedes de CABA: Paraguay 2451, Recoleta, y Amenábar 2032, Belgrano.
            Somos un servicio técnico independiente, no un centro oficial de Xiaomi.
            Con repuesto en stock, pantalla, batería o carga USB-C salen en 1 a 4 horas según el trabajo.
          </p>
          <ul aria-label="Sucursales para reparar tu Xiaomi" className="divide-y divide-[#333336] border-y border-[#333336]">
            {BRANCHES.map((branch) => (
              <li key={branch.slug} className="flex flex-wrap items-center justify-between gap-x-6 py-2">
                <Link href={branch.url} className="tc-link inline-flex min-h-11 items-center font-semibold">
                  {branch.shortName}: {branch.street}
                </Link>
                <a href={branch.mapUrl} className="tc-link inline-flex min-h-11 items-center text-sm">
                  Cómo llegar a {branch.shortName}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <GoogleReviewsAPI />

        <details className="group border-y border-[#333336] py-6">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6aa6ff] [&::-webkit-details-marker]:hidden"><div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.1] text-[#f5f5f7]">
              ¿Cómo es el proceso de reparación de Xiaomi en Team Celular?
            </h2>
            <p className="mt-2 text-lg text-[#a1a1a6]">
              Cuatro etapas, de la recepción a la prueba final
            </p>
          </div><span aria-hidden className="text-3xl text-[#a1a1a6] group-open:rotate-45">+</span></summary>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {processSteps.map((step) => {
              const Icon = step.Icon;
              return (
                <article
                  key={step.title}
                  className="bg-[#1d1d1f] rounded-[28px] p-6 transition"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-black text-2xl text-white">
                      <Icon />
                    </div>
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-[#f5f5f7]">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-[#a1a1a6]">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </details>

        <section aria-labelledby="preguntas-xiaomi" className="space-y-6">
          <h2 id="preguntas-xiaomi" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-[#f5f5f7]">
            Preguntas frecuentes sobre reparación Xiaomi
          </h2>
          <RepairFaqList items={faq} />
        </section>

        <GuideInterlinkSection currentGuide="/guias/reparacion-xiaomi-buenos-aires" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Reparación de Xiaomi en Buenos Aires",
              description:
                "Servicio técnico para Xiaomi, Redmi y POCO en CABA con repuestos identificados en el presupuesto.",
              provider: { "@id": `${SITE_URL}#organization` },
              // Rango y catalogo salen de repairPrices: un unico lugar donde el precio
              // visible y el structured data no pueden divergir.
              priceRange: `ARS ${priceRangeOf(BRAND_REPAIR_PRICES.xiaomi).low.toLocaleString("es-AR")}-${priceRangeOf(BRAND_REPAIR_PRICES.xiaomi).high.toLocaleString("es-AR")}`,
              ...buildPriceOffers(BRAND_REPAIR_PRICES.xiaomi, "Xiaomi"),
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
  );
}
