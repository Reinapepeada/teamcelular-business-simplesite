import RepairWorkNotes from "@/components/repairs/RepairWorkNotes";
import Link from "next/link";
import type { Metadata } from "next";
import type { IconType } from "react-icons";
import { BsPlus } from "react-icons/bs";
import {
  FaBatteryFull,
  FaBolt,
  FaCamera,
  FaMicrochip,
  FaMobileAlt,
  FaShieldAlt,
  FaTint,
} from "react-icons/fa";
import { SiApple } from "react-icons/si";
import ArticleSchema from "@/components/seo/ArticleSchema";
import AuthorByline from "@/components/seo/AuthorByline";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import GuideInterlinkSection from "@/components/seo/GuideInterlinkSection";
import {
  IPHONE_PARTS_WARRANTY_MESSAGE,
  PRICE_REFERENCE_MESSAGE,
  SCREEN_BATTERY_TIMING_MESSAGE,
} from "@/lib/copyStandards";
import GuideByline, { formatGuideDate } from "@/components/seo/GuideByline";
import BrandWorkshopNotes from "@/components/seo/BrandWorkshopNotes";
import { DataBand } from "@/components/seo/InfoGuidePage";
import BrandMark from "@/components/guides/BrandMark";
import ChoicePanels from "@/components/guides/ChoicePanels";
import FaultPanel from "@/components/guides/FaultPanel";
import { BRAND_WORKSHOPS } from "@/lib/workshopStats";
import ClosingCta from "@/components/brand/ClosingCta";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import IphonePriceQuote from "@/components/repairs/IphonePriceQuote";
import RepairFaqList from "@/components/repairs/RepairFaqList";
import { IPHONE_CHARGING_FLEX_PRICE, PLACA_REVISION_RANGE, formatArsPrice, otherPaymentsLabel } from "@/lib/repairPrices";
import { BRANCHES, BUSINESS_PROFILE } from "@/lib/businessProfile";
import {
  IPHONE_MODELS,
  IPHONE_MODELS_WITH_PAGE,
  IPHONE_NO_WARNING_MESSAGE,
  IPHONE_PAYMENT_MESSAGE,
  IPHONE_PRICES_UPDATED,
  batteryPrefix,
  screenPriceLabel,
  lowestScreenPrice,
} from "@/app/(site)/reparaciones/iphone/iphoneModels";

// Precio minimo publicado: sale de la misma tabla que la pagina, no se hardcodea.
const IPHONE_SCREEN_FROM = formatArsPrice(
  Math.min(...IPHONE_MODELS.map((m) => m.screen).filter((v): v is number => Boolean(v))),
);
const IPHONE_BATTERY_FROM = formatArsPrice(
  Math.min(...IPHONE_MODELS.map((m) => m.battery).filter((v): v is number => v !== null)),
);
const BOARD_REVIEW = PLACA_REVISION_RANGE;
const modelPrices = (slug: string) => {
  const model = IPHONE_MODELS.find((m) => m.slug === slug)!;
  return `En un ${model.name}, la pantalla sale ${screenPriceLabel(model)} y la batería, ${model.battery ? `${batteryPrefix(model)}${formatArsPrice(model.battery)}` : "a consultar"}.`;
};

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const PAGE_PATH = "/guias/reparacion-iphone-buenos-aires";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

// Una sola fecha para metadata, schema y las dos firmas visibles.
const MODIFIED_TIME = "2026-12-29T00:00:00Z";

export const metadata: Metadata = {
  title: "Reparación de iPhone en CABA | Precios por Modelo",
  description:
    `Arreglo de iPhone en Recoleta y Belgrano, sin turno. Pantalla desde ${IPHONE_SCREEN_FROM} y batería desde ${IPHONE_BATTERY_FROM}: mirá el precio de tu modelo.`,
  keywords: [
    "reparacion iphone buenos aires",
    "service iphone caba",
    "cambio pantalla iphone",
    "cambio pantalla iphone true tone",
    "cambio ficha de carga iphone",
    "cambio vidrio trasero iphone",
    "cambio bateria iphone original",
    "reparacion face id iphone",
    "reparacion placa iphone",
    "service tecnico apple argentina",
    "reparar iphone mojado caba",
    "repuestos iphone certificados",
    "diagnostico iphone en el dia",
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
    title: "Reparación de iPhone en CABA | Precios por Modelo",
    description:
      "Elegí tu modelo para ver precios de pantalla y batería. Recoleta y Belgrano, sin turno, con precio y stock confirmados antes de reparar.",
    type: "article",
    url: PAGE_URL,
    locale: "es_AR",
    images: [
      {
        url: "https://teamcelular.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Laboratorio de reparación de iPhone en Team Celular",
      },
    ],
    publishedTime: "2024-01-15T00:00:00Z",
    modifiedTime: MODIFIED_TIME,
    section: "Guías técnicas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reparación de iPhone en CABA | Team Celular",
    description:
      "Precios de pantalla y batería por modelo de iPhone. Recoleta y Belgrano, sin turno. Consultá el repuesto y el stock antes de venir.",
    images: ["https://teamcelular.com/opengraph-image.png"],
  },
};

type Fault = {
  /** Texto del botón: la falla como la nombra el cliente. */
  chip: string;
  Icon: IconType;
  /** Nombre del servicio en el catálogo del schema. */
  title: string;
  symptom: string;
  description: string;
  /** Dos datos duros: etiqueta y valor. */
  facts: [string, string][];
  next: string;
  link: { href: string; label: string };
};

// Una sola lista para el selector de fallas y para el catálogo del schema.
const faults: Fault[] = [
  {
    chip: "Pantalla",
    Icon: FaMobileAlt,
    title: "Cambio de pantalla para iPhone",
    symptom: "Pantalla con líneas, manchas o touch que falla",
    description:
      "Cambiamos el módulo completo. Te explicamos las opciones de repuesto y la calibración disponible. No aparece el aviso de pieza desconocida. True Tone y ProMotion dependen del modelo y del módulo elegido.",
    facts: [["Tiempo, con repuesto en stock", "2 a 4 h"], ["Precio", `desde ${IPHONE_SCREEN_FROM}`]],
    next: "Es urgente si el touch no responde o aparecen zonas negras. Mandanos el modelo exacto y una foto del daño.",
    link: { href: "/reparaciones/cambio-pantalla-caba", label: "Cambio de pantalla en CABA: precio y detalles" },
  },
  {
    chip: "Batería",
    Icon: FaBatteryFull,
    title: "Cambio de batería",
    symptom: "La batería dura poco, se apaga o calienta",
    description:
      "Para iPhone que se apagan con 20%, calientan o marcan salud por debajo del 80%. Medimos el consumo antes, por si el problema no es la batería.",
    facts: [["Tiempo, con seña y repuesto en stock", "1 a 2 h"], ["Precio", `desde ${IPHONE_BATTERY_FROM}`]],
    next: "Es más urgente si la carga baja de golpe o la batería se hincha. Fijate la salud en Ajustes > Batería y pasanos el número.",
    link: { href: "/reparaciones/cambio-bateria-iphone-caba", label: "Cambio de batería de iPhone: precio por modelo" },
  },
  {
    chip: "No carga",
    Icon: FaBolt,
    title: "Puerto de carga y audio inferior",
    symptom: "No carga, carga lento o hace falso contacto",
    description:
      "Carga solo si movés el cable, no lo detecta o no te escuchan en las llamadas. Cambiamos el flex inferior Lightning o USB-C.",
    facts: [
      ["Tiempo, si es el flex de carga", "2 a 3 h"],
      ["Precio, según modelo", `${formatArsPrice(IPHONE_CHARGING_FLEX_PRICE.from)} a ${formatArsPrice(IPHONE_CHARGING_FLEX_PRICE.to)}`],
    ],
    next: "Probá con otro cable y no lo limpies con aguja. Es urgente si no enciende o solo carga en una posición.",
    link: { href: "/reparaciones/cambio-pin-carga-caba", label: "Cambio de pin de carga en CABA: precio y detalles" },
  },
  {
    chip: "Se mojó",
    Icon: FaTint,
    title: "Recuperación de iPhone mojado",
    symptom: "Se mojó o le entró humedad",
    description:
      "Lo abrimos, revisamos los conectores y limpiamos la corrosión para evaluar el daño. El precio y el plazo del arreglo se confirman por escrito.",
    facts: [["Informe, si necesita revisión de placa", "hasta 72 h hábiles"], ["Precio", "Por presupuesto"]],
    next: "No lo cargues ni le des calor. Traelo apagado lo antes posible: el arroz no sirve.",
    link: { href: "/reparaciones/recuperacion-celular-mojado-caba", label: "Recuperación de celular mojado en CABA" },
  },
  {
    chip: "Face ID",
    Icon: FaShieldAlt,
    title: "Face ID, cámara frontal y sensores",
    symptom: "Falla Face ID, la cámara frontal o los sensores",
    description:
      "Face ID que dejó de andar después de un golpe o de mojarse, cámara selfie en negro o pantalla que no se apaga en las llamadas.",
    facts: [["Tiempo, si no hace falta trabajar la placa", "3 a 6 h"], ["Precio", "Por presupuesto"]],
    next: "Traelo para ver si es flex, módulo o placa. Es urgente si no podés desbloquearlo.",
    link: { href: "/guias/face-id-touch-id-no-funciona", label: "Face ID o Touch ID no funciona: qué revisar" },
  },
  {
    chip: "Cámara",
    Icon: FaCamera,
    title: "Cámaras traseras y estabilización",
    symptom: "Fotos borrosas o cámara trasera que vibra",
    description:
      "Fotos borrosas, la cámara vibra o hace ruido, o se partió el vidrio del lente. Te decimos si alcanza con el lente o hay que cambiar el módulo.",
    facts: [["Tiempo, con repuesto en stock", "2 a 4 h"], ["Precio", "Por presupuesto"]],
    next: "Mandanos el modelo y una foto sacada con esa cámara.",
    link: { href: "/reparaciones/cambio-camara-caba", label: "Cambio de cámara en CABA: precio y detalles" },
  },
  {
    chip: "No prende",
    Icon: FaMicrochip,
    title: "Placa lógica",
    symptom: "No prende o se reinicia en la manzanita",
    description:
      "Que no encienda no alcanza para saber si es la placa: primero descartamos batería, flex y puerto de carga. El arreglo de placa lleva semanas y se cotiza por escrito.",
    facts: [["Informe de placa", "hasta 72 h hábiles"], ["Revisión de placa", BOARD_REVIEW]],
    next: "La revisión se descuenta si aceptás la reparación.",
    link: { href: "/reparaciones/reparacion-placa-caba", label: "Reparación de placa en CABA: cómo trabajamos" },
  },
];

const workNotes = [
  {
    title: "Lo probamos con vos adelante",
    description: "Anotamos el IMEI y las marcas que ya tiene. Probamos cámaras, micrófono, carga, parlantes, WiFi, Bluetooth y Face ID o Touch ID.",
  },
  {
    title: "Buscamos la falla de origen",
    description: "Revisamos la falla antes de cotizar. Si requiere revisión de placa, el informe se entrega en hasta 72 horas hábiles.",
  },
  {
    title: "Aprobás el presupuesto y reparamos",
    description: "Antes de instalar te explicamos qué repuesto hay disponible y qué funciones conserva en tu modelo.",
  },
  {
    title: "Prueba final y garantía",
    description: "Lo cargamos, lo calentamos un rato y probamos todo de nuevo antes de devolvértelo.",
  },
];

const serviceFacts = [
  { value: "2 a 4 h", label: "cambio de pantalla, con repuesto en stock" },
  { value: "1 a 2 h", label: "cambio de batería, con seña y repuesto en stock" },
  { value: `${BUSINESS_PROFILE.warrantyDays} días`, label: "de garantía escrita en cambios de piezas" },
];

const faq = [
  {
    question: "¿Cuánto sale arreglar un iPhone 11, 13 o 14?",
    answer: `${["11", "13", "14"].map(modelPrices).join(" ")} ${IPHONE_PAYMENT_MESSAGE} Confirmamos el repuesto, el stock y el valor exacto antes de reparar.`,
  },
  {
    question: "¿El precio corresponde a una pantalla original o compatible?",
    answer:
      `No hay una sola calidad de repuesto para todos los modelos. Donde ofrecemos dos opciones, la tabla muestra el precio de cada una. Antes de instalar aclaramos qué repuesto hay y qué funciones conserva: True Tone, brillo y ProMotion. True Tone depende del modelo, del estado de la pantalla original y del repuesto elegido. ${IPHONE_NO_WARNING_MESSAGE}`,
  },
  {
    question: "¿Cuánto tarda el cambio de pantalla o de batería de un iPhone?",
    answer: `${SCREEN_BATTERY_TIMING_MESSAGE} ${BRAND_WORKSHOPS.iphone.notes[0].description}`,
  },
  {
    question: "¿Cuánto cuesta el diagnóstico si no hago la reparación?",
    answer: `La revisión técnica cuesta $25.000, y la de placa, de ${BOARD_REVIEW}. Informamos el monto antes de abrir el equipo. Si no reparás, pagás solo la revisión y te llevás el presupuesto por escrito. Si reparás, ese costo se descuenta del trabajo.`,
  },
  {
    question: "¿La garantía cubre mano de obra y repuesto?",
    answer: IPHONE_PARTS_WARRANTY_MESSAGE,
  },
  {
    question: "¿El cambio de pantalla del iPhone 14 o 15 afecta al Face ID?",
    answer:
      "En iPhone 14 y 15 el Face ID está en el módulo frontal separado, por lo que un cambio de display correcto no lo afecta. Verificamos su funcionamiento antes y después de cada reemplazo.",
  },
  {
    question: "¿Cómo saben si mi iPhone tiene una falla de placa?",
    answer:
      "Que no encienda o se reinicie no alcanza para saberlo: también puede fallar la batería, el puerto de carga o un flex. Medimos consumo y alimentación antes de cotizar. Si requiere revisión de placa, el informe se entrega en hasta 72 horas hábiles.",
  },
  {
    question: "¿Team Celular es service oficial de Apple?",
    answer:
      "No. Somos un servicio técnico independiente de Apple, con dos locales en Capital Federal. En cada presupuesto aclaramos si el repuesto es original o compatible, y qué funciones pueden verse afectadas, como True Tone.",
  },
  {
    question: "¿Trabajan iPhone X, XR, XS y generaciones anteriores?",
    answer:
      "Sí. Trabajamos desde iPhone 8 en adelante, incluidos 8 Plus, X, XR, XS, XS Max, SE 2020 y SE 2022. Para esos modelos, preguntanos si hay repuesto antes de venir.",
  },
];

export default function IphoneRepairGuidePage() {
  return (
    <>
    <div className="flex w-full justify-center px-4 py-8 sm:py-12">
      <ArticleSchema
        title="Reparación de iPhone en CABA: precios por modelo"
        description="Precios de pantalla y batería por modelo, opciones de repuesto y consultas en Recoleta y Belgrano, con garantía escrita de 90 días en cambios de piezas."
        publishedTime="2024-01-15T00:00:00Z"
        modifiedTime={MODIFIED_TIME}
        about={[
          "reparacion de iPhone en Buenos Aires",
          "service tecnico Apple en CABA",
          "cambio de pantalla iPhone",
          "cambio de bateria iPhone",
          "microelectronica para iPhone",
        ]}
        image="https://teamcelular.com/opengraph-image.png"
        url={PAGE_URL}
      />

      <article className="w-full max-w-6xl space-y-14">
        <BreadcrumbJsonLd
          items={[
            { name: "Inicio", url: `${SITE_URL}/` },
            { name: "Guías", url: `${SITE_URL}/guias` },
            { name: "Reparación de iPhone", url: PAGE_URL },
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
              Reparación iPhone
            </span>
          </nav>

          <header className="space-y-4 lg:pr-36">
            <h1 className="text-[clamp(2rem,6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.01em] text-tc-silk">
              Reparación de iPhone en CABA: precios por modelo
            </h1>
            <p className="max-w-[65ch] text-base leading-relaxed text-tc-ash sm:text-lg">
              Pantalla desde {IPHONE_SCREEN_FROM} y batería desde {IPHONE_BATTERY_FROM}, sin turno.
              Somos un servicio técnico independiente en Recoleta y Belgrano.
            </p>
            <TrackedCtaLink
              href="https://wa.me/5491151034595?text=Hola%20Team%20Celular%2C%20quiero%20consultar%20por%20la%20reparaci%C3%B3n%20de%20mi%20iPhone.%20Modelo%3A"
              ctaName="iphone_guide_top_whatsapp"
              ctaLocation="iphone_guide_top"
              ctaVariant="whatsapp"
              external
              className="tc-btn tc-btn-primary"
            >
              Consultar por WhatsApp
            </TrackedCtaLink>
          </header>
          <BrandMark>
            <SiApple />
          </BrandMark>
        </div>

        {/* !mt-8 y la firma debajo de la tarjeta: a 375 px el selector queda sobre la barra fija. */}
        <section id="costos-reparacion-iphone" className="!mt-8 scroll-mt-24 space-y-6">
          <div className="rounded-[28px] bg-tc-charcoal">
            <h2 className="px-6 pt-6 text-xl font-semibold text-tc-silk sm:text-2xl md:px-8">
              ¿Cuánto sale cambiar la pantalla o batería de tu iPhone?
            </h2>
            <IphonePriceQuote />
            <div className="space-y-4 px-6 pb-6 md:px-8">
              <TrackedCtaLink
                href="https://wa.me/5491151034595?text=Hola%20Team%20Celular%2C%20quiero%20confirmar%20precio%20y%20stock%20para%20mi%20iPhone.%20Modelo%3A%20%20Falla%3A"
                ctaName="iphone_guide_price_whatsapp"
                ctaLocation="iphone_guide_hero"
                ctaVariant="whatsapp"
                external
                className="tc-btn tc-btn-ghost"
              >
                Consultar precio y stock por WhatsApp
              </TrackedCtaLink>
              <p className="text-sm leading-6 text-tc-ash">
                {PRICE_REFERENCE_MESSAGE} {IPHONE_PAYMENT_MESSAGE}
              </p>
            </div>
          </div>

          <GuideByline modifiedTime={MODIFIED_TIME} />

          <DataBand
            label={`Precios de referencia, actualizados el ${IPHONE_PRICES_UPDATED} · Pesos argentinos`}
            title="Pantalla y batería de iPhone, modelo por modelo"
          >
            <p className="text-sm">{IPHONE_MODELS.length} modelos. Deslizá la lista para verlos todos.</p>
            <div
              role="region"
              aria-label="Tabla de precios de iPhone por modelo"
              tabIndex={0}
              className="max-h-[26rem] overflow-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-tc-link-ink"
            >
              <table className="w-full border-collapse text-left text-[15px]">
                <caption className="sr-only">
                  Precios de cambio de pantalla y batería de iPhone en Team Celular, CABA, actualizados el {IPHONE_PRICES_UPDATED}
                </caption>
                <thead className="sticky top-0 bg-tc-silk">
                  <tr>
                    <th scope="col" className="border-b border-tc-steel py-2 pr-3 text-sm font-semibold">Modelo</th>
                    <th scope="col" className="border-b border-tc-steel py-2 pr-3 text-sm font-semibold">Pantalla</th>
                    <th scope="col" className="border-b border-tc-steel py-2 text-sm font-semibold">Batería</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-tc-line">
                  {IPHONE_MODELS.map((model) => (
                    <tr key={model.slug}>
                      <th scope="row" className="py-2.5 pr-3 align-top font-semibold">
                        {(IPHONE_MODELS_WITH_PAGE as readonly string[]).includes(model.slug) ? (
                          <Link href={`/reparaciones/iphone/${model.slug}`} className="underline underline-offset-2">
                            {model.name}
                          </Link>
                        ) : (
                          model.name
                        )}
                      </th>
                      <td className="py-2.5 pr-3 align-top tabular-nums">
                        {model.screen ? screenPriceLabel(model) : "Consultar"}
                        {model.screen ? <span className="block whitespace-pre-line text-xs">{otherPaymentsLabel(lowestScreenPrice(model)!, lowestScreenPrice(model)!, "3 cuotas")}</span> : null}
                        {" "}
                        <span className="block text-xs text-tc-graphite">
                          {/* Con dos opciones, cada una lleva su precio al lado. */}
                          {model.screenAlternative && model.screen
                            ? `${model.screenAlternative.quality}: ${formatArsPrice(model.screenAlternative.price)} · ${model.screenQuality}: ${formatArsPrice(model.screen)}`
                            : model.screenQuality}
                        </span>
                      </td>
                      <td className="py-2.5 align-top tabular-nums">
                        {model.battery ? `${batteryPrefix(model)}${formatArsPrice(model.battery)}` : "Consultar"}
                        {model.battery ? <span className="block whitespace-pre-line text-xs">{otherPaymentsLabel(model.battery, model.battery, "3 cuotas")}</span> : null}
                        {" "}
                        {model.batteryAmpsentrix ? (
                          <span className="block text-xs text-tc-graphite">Ampsentrix: {formatArsPrice(model.batteryAmpsentrix)}</span>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              {IPHONE_PAYMENT_MESSAGE} En iPhone 17, la batería queda a consultar. {IPHONE_NO_WARNING_MESSAGE}
            </p>
          </DataBand>

          <nav aria-label="Reparaciones por modelo de iPhone">
            <p className="text-sm text-tc-ash">Precios y detalles de reparación de tu modelo:</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {IPHONE_MODELS_WITH_PAGE.map((slug) => (
                <li key={slug}>
                  <Link href={`/reparaciones/iphone/${slug}`} className="inline-flex min-h-11 items-center rounded-full border border-tc-paper/25 px-4 py-2 text-sm font-semibold text-tc-paper hover:border-tc-action hover:text-tc-link-ink dark:hover:text-tc-link">
                    {IPHONE_MODELS.find((model) => model.slug === slug)?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <section aria-labelledby="fallas-iphone" className="space-y-6">
          <h2 id="fallas-iphone" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-tc-silk">
            ¿Qué hacer según la falla del iPhone?
          </h2>
          <ChoicePanels
            title="¿Qué le pasa a tu iPhone?"
            legend="Tocá la falla"
            name="falla-iphone"
            options={faults.map((fault) => ({
              label: fault.chip,
              panel: <FaultPanel fault={fault} />,
            }))}
          />
          <p className="max-w-[65ch] text-sm leading-6 text-tc-ash">
            Si tu falla es de carga, cámara o placa, necesitamos diagnosticarla.
            La revisión técnica cuesta $25.000; la revisión de placa cuesta de {BOARD_REVIEW}.
            Informamos el costo antes de abrir el equipo y se descuenta si avanzás con la reparación.
          </p>
          <TrackedCtaLink
            href="/presupuesto-reparacion#solicitar-presupuesto"
            ctaName="iphone_guide_other_repair_budget"
            ctaLocation="iphone_guide_prices"
            ctaVariant="secondary"
            className="tc-btn tc-btn-primary"
          >
            Pedir presupuesto para otra falla de mi iPhone
          </TrackedCtaLink>
        </section>

        <BrandWorkshopNotes brand="iPhone" workshop={BRAND_WORKSHOPS.iphone} />

        <AuthorByline updatedLabel={formatGuideDate(MODIFIED_TIME)} className="mt-6" />

        <section aria-labelledby="donde-reparar" className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-5">
            <h2 id="donde-reparar" className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-tc-silk">
              ¿Dónde arreglar un iPhone en CABA?
            </h2>
            <p className="max-w-[65ch] text-[17px] leading-relaxed text-tc-ash">
              Team Celular arregla iPhone en dos locales de CABA, sin turno previo:
              Paraguay 2451, Recoleta, y Amenábar 2032, Belgrano. Elegí el que te quede más cerca. Atendemos de lunes a viernes de 10:30 a 18:00.
              Reparamos celulares hace más de 15 años.
            </p>
            <ul aria-label="Sucursales para reparar tu iPhone" className="divide-y divide-tc-smoke border-y border-tc-smoke">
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
          </div>
          <dl className="space-y-6">
            {serviceFacts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-sm leading-5 text-tc-ash">{fact.label}</dt>
                <dd className="text-[clamp(2.25rem,6vw,3.5rem)] font-semibold leading-none tabular-nums text-tc-silk">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <GoogleReviewsAPI />

        <details className="group rounded-[28px] border border-tc-paper/15 p-6 sm:p-8">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 rounded-lg text-xl font-semibold text-tc-silk focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-link [&::-webkit-details-marker]:hidden">
            <h2 className="inline">Servicio técnico de iPhone: del diagnóstico a la entrega</h2>
            <BsPlus aria-hidden className="h-6 w-6 shrink-0 text-tc-ash transition-transform group-open:rotate-45 motion-reduce:transition-none" />
          </summary>
          <div className="mt-6 text-tc-ash">
            <RepairWorkNotes notes={workNotes} />
            <Link href="/guias/caso-iphone-16-pro-max-golpe-pantalla-camara" className="tc-link mt-4 inline-flex min-h-11 items-center">
              Ver el caso de un iPhone 16 Pro Max golpeado
            </Link>
          </div>
        </details>

        <section className="space-y-7">
          <h2 className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold leading-tight text-tc-silk">
            Preguntas frecuentes sobre reparación de iPhone
          </h2>
          <RepairFaqList items={faq} />
        </section>

        <p className="text-sm leading-6 text-tc-ash">
          Para entender las diferencias entre repuestos, consultá la información de Apple sobre{" "}
          <a href="https://support.apple.com/es-la/103256" className="tc-link">
            pantallas de iPhone, True Tone e historial de piezas
          </a>.
          Las opciones disponibles para tu equipo se aclaran en el presupuesto.
          Si después de un cambio hecho en otro lugar aparece «Finalizar reparación» o «Desconocida», mirá{" "}
          <Link href="/guias/asistente-de-reparacion-iphone" className="tc-link">
            cómo usar el Asistente de reparación del iPhone
          </Link>.
        </p>

        <GuideInterlinkSection currentGuide="/guias/reparacion-iphone-buenos-aires" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Reparación de iPhone en Buenos Aires",
              description:
                "Servicio técnico independiente de iPhone en CABA: pantalla, batería, carga y placa, con repuesto, precio y plazo confirmados antes de reparar y garantía escrita de 90 días en cambios de piezas.",
              provider: { "@id": `${SITE_URL}#organization` },
              areaServed: {
                "@type": "City",
                name: "Buenos Aires",
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Servicios de reparación de iPhone",
                itemListElement: faults.map((fault) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: fault.title,
                    description: fault.description,
                  },
                })),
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
      <ClosingCta title="Pedí el precio para tu iPhone" text="Contanos modelo y falla. Te confirmamos precio, repuesto y plazo antes de abrirlo.">
        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="guide_next_budget_reparacion_iphone_buenos_aires" ctaLocation="guide_article_interlink" ctaVariant="primary" className="tc-btn tc-btn-primary">
          Pedir presupuesto
        </TrackedCtaLink>
        <BranchWhatsAppButton ctaName="guide_next_whatsapp_reparacion_iphone_buenos_aires" ctaLocation="guide_article_interlink" message="Hola Team Celular, leí la guía de iPhone y quiero una consulta. Modelo: __. Falla: __." className="tc-btn tc-btn-ghost">
          Consultar por WhatsApp
        </BranchWhatsAppButton>
      </ClosingCta>
    </>
  );
}
