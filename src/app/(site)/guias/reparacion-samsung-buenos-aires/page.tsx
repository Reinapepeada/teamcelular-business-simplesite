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
  FaTools,
  FaWrench,
} from "react-icons/fa";
import GuideByline, { formatGuideDate } from "@/components/seo/GuideByline";
import RepairBrandLinks from "@/components/repairs/RepairBrandLinks";
import ScreenQuoteDetails from "@/components/repairs/ScreenQuoteDetails";
import ModelPriceQuote from "@/components/repairs/ModelPriceQuote";
import RepairFaqList from "@/components/repairs/RepairFaqList";
import ChoicePanels from "@/components/guides/ChoicePanels";
import { DataBand } from "@/components/seo/InfoGuidePage";
import {
  MODEL_PRICES_CONFIRMED_ON,
  MODEL_SCREEN_PRICES_PERIOD,
  SAMSUNG_BATTERY_PRICES,
  SAMSUNG_CHARGING_PORT_PRICES,
  SAMSUNG_SCREEN_PRICES,
  formatPriceMonth,
  mergeModelPrices,
  type ModelPriceService,
} from "@/lib/modelScreenPrices";
import BrandWorkshopNotes from "@/components/seo/BrandWorkshopNotes";
import { BRAND_WORKSHOPS } from "@/lib/workshopStats";
import { BRAND_REPAIR_PRICES, CHARGING_PORT_PRICE, PLACA_REVISION_PRICE, PRICES_UPDATED_LABEL, buildPriceOffers, formatArsPrice, priceRangeOf } from "@/lib/repairPrices";

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const PAGE_PATH = "/guias/reparacion-samsung-buenos-aires";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const SCREEN_A = BRAND_REPAIR_PRICES.samsung[0];
const SCREEN_S = BRAND_REPAIR_PRICES.samsung[1];
const BATTERY_A = BRAND_REPAIR_PRICES.samsung[2];
const BATTERY_S = BRAND_REPAIR_PRICES.samsung[3];
const formatRange = (price: { from: number; to: number }) =>
  `${formatArsPrice(price.from)} a ${formatArsPrice(price.to)}`;

// Una fila por modelo: la usan el selector de arriba y la tabla.
const MODEL_PRICES = mergeModelPrices({
  pantalla: SAMSUNG_SCREEN_PRICES,
  "batería": SAMSUNG_BATTERY_PRICES,
  "pin de carga": SAMSUNG_CHARGING_PORT_PRICES,
});
// Reparación, cómo se nombra en el selector y cómo titula su columna.
const SERVICES: [ModelPriceService, string, string][] = [
  ["pantalla", "Cambio de pantalla", "Pantalla"],
  ["batería", "Cambio de batería", "Batería"],
  ["pin de carga", "Cambio de pin de carga", "Pin de carga"],
];
const screenFrom = (model: string) =>
  formatArsPrice(SAMSUNG_SCREEN_PRICES.find((row) => row.model === model)!.from);

// Una sola fecha para metadata, schema y las dos firmas visibles.
const MODIFIED_TIME = "2026-12-03T00:00:00Z";

export const metadata: Metadata = {
  title: "Reparación Samsung en CABA | Precios de Pantalla",
  description:
    `¿Cuánto sale cambiar la pantalla de un Samsung? Galaxy A/M desde ${formatArsPrice(SCREEN_A.from)} y S/Ultra desde ${formatArsPrice(SCREEN_S.from)}. Recoleta y Belgrano, sin turno`,
  keywords: [
    "reparacion samsung buenos aires",
    "service samsung caba",
    "cambio pantalla samsung amoled",
    "reparacion galaxy s24",
    "reparar samsung z fold",
    "cambio bateria samsung recoleta",
    "reparacion placa samsung",
    "servicio tecnico galaxy a",
    "reparar puerto usb c samsung",
    "tecnico samsung buenos aires",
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
    title: "Reparación de Samsung Galaxy en Buenos Aires, CABA | Team Celular",
    description:
      "Team Celular, Paraguay 2451 Recoleta CABA. Pantalla, batería y USB-C según modelo y stock. Informe de placa en hasta 72 h hábiles y arreglo por presupuesto. Galaxy S, A y Z.",
    type: "article",
    url: PAGE_URL,
    locale: "es_AR",
    images: [
      {
        url: "https://teamcelular.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Reparación de Samsung Galaxy en Team Celular",
      },
    ],
    publishedTime: "2026-03-12T00:00:00Z",
    modifiedTime: MODIFIED_TIME,
    section: "Guías técnicas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reparación de Samsung Galaxy en CABA | Team Celular",
    description:
      "Team Celular, Paraguay 2451 Recoleta. Pantalla y batería según modelo y stock. Galaxy S, A, Note y Z Fold.",
    images: ["https://teamcelular.com/opengraph-image.png"],
  },
};

const processSteps = [
  {
    title: "Lo probamos antes de abrirlo",
    description:
      "Anotamos el número de serie y probamos pantalla, cámaras, sensores, WiFi, Bluetooth y carga rápida con vos adelante. Así queda claro qué andaba y qué no.",
    duration: "15 min",
    Icon: FaMobileAlt,
  },
  {
    title: "Buscamos la falla de origen",
    description:
      "Medimos consumo y revisamos batería y USB-C. Si requiere revisión de placa, el informe se entrega en hasta 72 horas hábiles; el arreglo lleva semanas y se presupuesta por separado.",
    duration: "según la falla",
    Icon: FaTools,
  },
  {
    title: "Cambio de la pieza",
    description:
      "Antes de instalar te decimos qué repuesto hay para tu modelo y qué funciones conserva. Con stock, pantalla en 2-4 h y batería en 1-2 h; para otros trabajos confirmamos el plazo antes de empezar.",
    duration: "según el trabajo",
    Icon: FaWrench,
  },
  {
    title: "Prueba final y garantía",
    description:
      "Probamos llamadas, cámaras, datos, carga rápida y temperatura antes de devolvértelo.",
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
      "Líneas verdes, manchas negras o touch que no responde. Cambiamos el módulo completo y te avisamos si el repuesto mantiene los 120 Hz.",
    facts: [["Tiempo, con módulo en stock", "2 a 4 h"], ["Precio Galaxy A / M", `desde ${formatArsPrice(SCREEN_A.from)}`]],
    next: "Es urgente si aparecen zonas negras o el táctil deja de responder. Mandanos el modelo exacto y una foto.",
    link: { href: "/reparaciones/cambio-pantalla-caba", label: "Cambio de pantalla en CABA: precio y detalles" },
  },
  {
    chip: "Batería",
    Icon: FaBatteryFull,
    symptom: "Batería que dura poco, se apaga o se hincha",
    description:
      "Se apaga con el frío, pasa de 30% a 0% de golpe o pierde carga sin usarlo. Medimos el consumo antes de cambiarla.",
    facts: [["Tiempo, con repuesto en stock", "1 a 2 h"], ["Precio Galaxy A / M", `desde ${formatArsPrice(BATTERY_A.from)}`]],
    next: "Si la tapa se levantó, apagalo y no lo cargues: la batería está hinchada.",
    link: { href: "/reparaciones/cambio-bateria-caba", label: "Cambio de batería en CABA: precio y detalles" },
  },
  {
    chip: "No carga",
    Icon: FaBolt,
    symptom: "No carga, carga lento o el USB-C hace falso contacto",
    description:
      "Carga solo en una posición, el cable queda flojo o dejó de aparecer la carga rápida. Cambiamos el módulo de carga.",
    facts: [["Tiempo, si es el módulo de carga", "2 a 3 h"], ["Precio, según modelo", formatRange(CHARGING_PORT_PRICE)]],
    next: "No lo limpies con una aguja: se doblan los pines. Si la falla está en la placa, lleva más tiempo.",
    link: { href: "/reparaciones/cambio-pin-carga-caba", label: "Cambio de pin de carga en CABA: precio y detalles" },
  },
  {
    chip: "Se mojó o no prende",
    Icon: FaMicrochip,
    symptom: "Queda en el logo, se reinicia o se mojó",
    description:
      "Queda en el logo, se reinicia solo o no prende después de un golpe o de mojarse. El arreglo de placa lleva semanas y se confirma precio y plazo por escrito.",
    facts: [["Informe de placa", "hasta 72 h hábiles"], ["Revisión de placa", formatArsPrice(PLACA_REVISION_PRICE)]],
    next: "Si se mojó, no lo cargues ni le des calor: traelo apagado cuanto antes. La revisión se descuenta si se repara.",
    link: { href: "/reparaciones/reparacion-placa-caba", label: "Reparación de placa en CABA: cómo trabajamos" },
  },
  {
    chip: "Cámara",
    Icon: FaCamera,
    symptom: "Cámara que no enfoca o vibra",
    description:
      "Fotos borrosas, zumbido al abrir la cámara o lente trasero partido. En Galaxy S suele ser el estabilizador (OIS) del módulo.",
    facts: [["Tiempo, con repuesto en stock", "2 a 4 h"], ["Precio", "Por presupuesto"]],
    next: "Mandanos el modelo y una foto sacada con esa cámara.",
    link: { href: "/reparaciones/cambio-camara-caba", label: "Cambio de cámara en CABA: precio y detalles" },
  },
  {
    chip: "Z Fold / Flip",
    Icon: FaWrench,
    symptom: "Z Fold o Z Flip que no abre, no da imagen o falla en el pliegue",
    description:
      "Revisamos pliegue, bisagra, flex y pantalla interna para ver si conviene cambiar una pieza o el conjunto. Te pasamos las dos opciones.",
    facts: [["Tiempo, según bisagra, flex y repuesto", "24 a 72 h"], ["Precio", "Por presupuesto"]],
    next: "No fuerces la bisagra: el flex o la pantalla interna se dañan más.",
    link: null,
  },
];

// Trabajo, plazo y precio por línea, para el modelo que no está en la tabla.
const rangeRows = [
  ["Pantalla Galaxy A / M", "2 a 4 h · A16, A26, A35, A36, A54, A55, A56", formatRange(SCREEN_A)],
  ["Pantalla Galaxy S / Ultra", "2 a 4 h · S20 FE a S25", formatRange(SCREEN_S)],
  ["Batería Galaxy A / M", "1 a 2 h", formatRange(BATTERY_A)],
  ["Batería Galaxy S / Ultra", "1 a 2 h", formatRange(BATTERY_S)],
  ["Pin de carga, líneas S y A", "2 a 3 h", formatRange(CHARGING_PORT_PRICE)],
  ["Bisagra o flex de Z Fold y Z Flip", "24 a 72 h", "Consultar"],
  ["Revisión técnica, sin placa", "plazo a confirmar al ingreso", "$15.000 a $25.000"],
  ["Revisión de placa", "informe en hasta 72 h hábiles", formatArsPrice(PLACA_REVISION_PRICE)],
];

const faq = [
  {
    question: "¿Cuánto sale cambiar la pantalla de un celular Samsung?",
    answer: `En Team Celular, el cambio de pantalla Galaxy A / M va de ${formatRange(SCREEN_A)} y Galaxy S / Ultra de ${formatRange(SCREEN_S)}. Son rangos en pesos argentinos por familia, no un precio único para todos los modelos. El valor exacto depende del modelo, la calidad del módulo y el stock; lo confirmamos antes de reparar.`,
  },
  {
    question: "¿Cuánto cuesta la pantalla de un Samsung A15, A16, A54 o A56?",
    answer: `En nuestra tabla, el cambio de pantalla figura desde ${screenFrom("Galaxy A15")} en el Galaxy A15, ${screenFrom("Galaxy A16")} en el A16, ${screenFrom("Galaxy A54")} en el A54 y ${screenFrom("Galaxy A56")} en el A56. Es el precio del trabajo terminado, no el del repuesto suelto. Cada modelo usa un módulo distinto: mandanos el tuyo para confirmar opciones y stock.`,
  },
  {
    question: "¿Por qué cambia tanto el precio de una pantalla Samsung?",
    answer:
      "Cambia por el modelo y por el módulo que se instala. La pantalla Service Pack prioriza las especificaciones originales del equipo. Una OLED compatible puede ofrecer una buena relación entre costo y resultado, y una alternativa económica puede cambiar brillo, color, consumo o respuesta táctil. Antes de instalar te decimos qué opción hay para tu modelo y qué funciones conserva.",
  },
  {
    question: "¿Cuánto tarda un cambio de pantalla Samsung?",
    answer:
      "Si el módulo está en stock, entre 2 y 4 horas en las líneas S y A. Si hay que pedirlo, te avisamos el plazo antes de que lo dejes.",
  },
  {
    question: "¿Se mantiene la tasa de refresco de 120 Hz?",
    answer:
      "Depende del repuesto: hay pantallas compatibles que no llegan a 120 Hz. Te lo decimos antes de instalar para que elijas.",
  },
  {
    question: "¿La reparación tiene garantía?",
    answer: MULTIBRAND_WARRANTY_MESSAGE,
  },
  {
    question: "¿Qué modelos de Samsung reparan?",
    answer:
      "Trabajamos las líneas Galaxy A, M, S, Note y los plegables Z Fold y Z Flip, del A02 al S25 Ultra. En los Ultra verificamos además respuesta táctil y tasa de refresco según el repuesto elegido. En Z Fold y Z Flip revisamos bisagra, flex y pantalla interna, y el trabajo lleva de 24 a 72 horas. Confirmamos el stock con el código exacto del equipo antes de desarmar.",
  },
  {
    question: "¿Es un servicio oficial de Samsung?",
    answer:
      "No somos un centro oficial Samsung. Somos un laboratorio técnico independiente en CABA y explicamos por escrito el diagnóstico, el repuesto ofrecido, el tiempo estimado y la garantía antes de avanzar.",
  },
  {
    question: "¿Cuánto cuesta el diagnóstico si no hago la reparación?",
    answer:
      "La revisión técnica va de $15.000 a $25.000, según la falla; la revisión de placa cuesta $45.000 y su informe se entrega en hasta 72 horas hábiles. Informamos el costo antes de abrir el equipo y se descuenta si aceptás la reparación. Si requiere arreglo de placa, lleva semanas y confirmamos precio y plazo por escrito.",
  },
];

export default function SamsungRepairGuidePage() {
  return (
    <div className="flex w-full justify-center px-4 py-8 sm:py-12">
      <ArticleSchema
        title="Reparación de Samsung en CABA: precios y opciones"
        description="Precios, tiempos y fallas comunes de Samsung Galaxy. Informe de revisión de placa en hasta 72 horas hábiles en CABA."
        publishedTime="2026-03-12T00:00:00Z"
        modifiedTime={MODIFIED_TIME}
        about={[
          "reparacion de Samsung en Buenos Aires",
          "service tecnico Samsung Galaxy en CABA",
          "cambio de pantalla AMOLED Samsung",
          "cambio de bateria Samsung Galaxy",
          "reparacion de Galaxy S, A, Z Fold y Z Flip",
        ]}
        image="https://teamcelular.com/opengraph-image.png"
        url={PAGE_URL}
      />

      <article className="w-full max-w-6xl space-y-14">
        <BreadcrumbJsonLd
          items={[
            { name: "Inicio", url: `${SITE_URL}/` },
            { name: "Guías", url: `${SITE_URL}/guias` },
            { name: "Reparación de Samsung", url: PAGE_URL },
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
              Reparación Samsung
            </span>
          </nav>

          <header className="space-y-4">
            <h1 className="text-[clamp(2rem,6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-[#f5f5f7]">
              Reparación de Samsung en CABA: precios y opciones
            </h1>
            <p className="max-w-[65ch] text-base leading-relaxed text-[#a1a1a6] sm:text-lg">
              Pantalla Galaxy A / M desde {formatArsPrice(SCREEN_A.from)} y S / Ultra desde {formatArsPrice(SCREEN_S.from)},
              en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032).
            </p>
          </header>
        </div>

        {/* !mt-8 y la firma debajo de la tarjeta: a 375 px el selector queda sobre la barra fija. */}
        <section id="costos-reparacion-samsung" className="!mt-8 scroll-mt-24 space-y-6">
          <div className="rounded-[28px] bg-[#1d1d1f]">
            <h2 className="px-6 pt-6 text-xl font-semibold text-[#f5f5f7] sm:text-2xl md:px-8">
              ¿Cuánto sale cambiar la pantalla de un celular Samsung?
            </h2>
            <ModelPriceQuote
              brand="Samsung"
              hint="Si no sabés cuál es: Ajustes → Acerca del teléfono → Nombre del modelo. Si tu Galaxy no figura, consultanos."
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
              ctaPrefix="samsung_model_price"
              ctaLocation="samsung_guide_prices"
            />
            <div className="space-y-4 px-6 pb-6 md:px-8">
              <TrackedCtaLink
                href="https://wa.me/5491151034595?text=Hola%20Team%20Celular%2C%20quiero%20saber%20el%20precio%20del%20cambio%20de%20pantalla%20de%20mi%20Samsung.%20Modelo%3A"
                ctaName="samsung_screen_price_whatsapp"
                ctaLocation="samsung_guide_hero"
                ctaVariant="whatsapp"
                external
                className="tc-btn tc-btn-ghost"
              >
                Consultar precio de mi Samsung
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
            title="Pantalla, batería y pin de carga de Samsung, modelo por modelo"
          >
            <p className="text-sm">
              {MODEL_PRICES.length} modelos. Cada valor es lo último que cobramos por ese trabajo, con el mes de la orden debajo.
              Tomalo como precio &quot;desde&quot;: la calidad del repuesto y el stock pueden cambiarlo. Deslizá la lista para verlos todos.
            </p>
            <div
              role="region"
              aria-label="Tabla de precios de Samsung Galaxy por modelo"
              tabIndex={0}
              className="max-h-[26rem] overflow-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066CC]"
            >
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Precio de cambio de pantalla, batería y pin de carga de Samsung Galaxy por modelo en CABA, {MODEL_SCREEN_PRICES_PERIOD}
                </caption>
                <thead className="sticky top-0 bg-[#f5f5f7]">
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
            </div>
            <p className="text-sm">
              Donde dice Consultar, no hay una orden terminada de ese trabajo entre {MODEL_SCREEN_PRICES_PERIOD}.
              Precios confirmados por el taller el {MODEL_PRICES_CONFIRMED_ON}.
            </p>
          </DataBand>

          <div className="space-y-4 rounded-[28px] bg-[#1d1d1f] p-6 md:p-8">
            <h2 className="text-xl font-semibold text-[#f5f5f7] sm:text-2xl">
              ¿Cuánto cuesta reparar un Samsung Galaxy en Buenos Aires?
            </h2>
            <p className="text-[15px] leading-relaxed text-[#a1a1a6]">
              Si tu modelo no está en la tabla, estos son los rangos por línea, vigentes al {PRICES_UPDATED_LABEL}.
              El número exacto lo confirmamos antes de reparar.
            </p>
            <table className="w-full border-collapse text-left text-[15px]">
              <caption className="sr-only">
                Precios de reparación de Samsung Galaxy en CABA por línea, vigentes al {PRICES_UPDATED_LABEL}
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
              ctaName="samsung_price_table_budget"
              ctaLocation="samsung_guide_prices"
              ctaVariant="primary"
              href="/presupuesto-reparacion#solicitar-presupuesto"
              className="tc-btn tc-btn-primary"
            >
              Pedir presupuesto exacto para mi Samsung
            </TrackedCtaLink>
          </div>
        </section>

        <section aria-labelledby="fallas-samsung" className="space-y-6">
          <h2 id="fallas-samsung" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-[#f5f5f7]">
            ¿Qué hacer según la falla del Samsung?
          </h2>
          <ChoicePanels
            title="¿Qué le pasa a tu Samsung?"
            legend="Tocá la falla"
            name="falla-samsung"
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
                  {fault.link && (
                    <Link href={fault.link.href} className="tc-link inline-flex min-h-11 items-center font-semibold">
                      {fault.link.label}
                    </Link>
                  )}
                </>
              ),
            }))}
          />
        </section>

        <BrandWorkshopNotes brand="Samsung" workshop={BRAND_WORKSHOPS.samsung} />

        <AuthorByline updatedLabel={formatGuideDate(MODIFIED_TIME)} className="mt-6" />

        <GoogleReviewsAPI />

        <details className="group border-y border-[#333336] py-6">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6aa6ff] [&::-webkit-details-marker]:hidden"><div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-[1.1] text-slate-900 dark:text-[#f5f5f7]">
              ¿Cómo es el proceso de reparación de Samsung en Team Celular?
            </h2>
            <p className="mt-2 text-lg text-slate-600 dark:text-[#a1a1a6]">
              Así trabajamos cada Galaxy que entra al taller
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
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-[#f5f5f7]">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-700 dark:text-[#a1a1a6]">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </details>

        <section aria-labelledby="preguntas-samsung" className="space-y-6">
          <h2 id="preguntas-samsung" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-[#f5f5f7]">
            Preguntas frecuentes sobre reparación de Samsung
          </h2>
          <RepairFaqList items={faq} />
        </section>

        <RepairBrandLinks />
        <GuideInterlinkSection currentGuide="/guias/reparacion-samsung-buenos-aires" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Reparación de Samsung en Buenos Aires",
              description:
                "Reparación de Samsung Galaxy en CABA: pantalla, batería, carga y placa.",
              provider: { "@id": `${SITE_URL}#organization` },
              // Rango y catalogo salen de repairPrices: un unico lugar donde el precio
              // visible y el structured data no pueden divergir.
              priceRange: `ARS ${priceRangeOf(BRAND_REPAIR_PRICES.samsung).low.toLocaleString("es-AR")}-${priceRangeOf(BRAND_REPAIR_PRICES.samsung).high.toLocaleString("es-AR")}`,
              ...buildPriceOffers(BRAND_REPAIR_PRICES.samsung, "Samsung Galaxy"),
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
