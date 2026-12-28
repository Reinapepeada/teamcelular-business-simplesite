import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ArticleSchema from "@/components/seo/ArticleSchema";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import GuideInterlinkSection from "@/components/seo/GuideInterlinkSection";
import ClosingCta from "@/components/brand/ClosingCta";
import Rows from "@/components/brand/Rows";
import { faqPageJsonLd, serializeJsonLd } from "@/lib/jsonLd";
import { REVIEW_COST_MESSAGE, BATTERY_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES } from "@/lib/infoGuides";
import GuideByline from "@/components/seo/GuideByline";
import RepairPriceTable from "@/components/seo/RepairPriceTable";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { BATTERY_PRICE_FLOOR, BRAND_REPAIR_PRICES, PLACA_REVISION_RANGE, PRICES_UPDATED_LABEL, formatArsPrice, type RepairPrice } from "@/lib/repairPrices";
import { IPHONE_MODELS, IPHONE_MODELS_WITH_PAGE, batteryPrefix, priceLabel } from "@/app/(site)/reparaciones/iphone/iphoneModels";

// Precios citables: minimos reales de las mismas fuentes que las tablas.
const ANDROID_BATTERY_FROM = Math.min(
  ...Object.values(BRAND_REPAIR_PRICES)
    .flat()
    .filter((p) => /bater/i.test(p.name))
    .map((p) => p.from),
);
// Una entrada por página de modelo: así las búsquedas de batería por modelo
// tienen un enlace a esa URL y no solo a los productos de la tienda.
const IPHONE_BATTERY_PAGES = IPHONE_MODELS.filter((m) =>
  (IPHONE_MODELS_WITH_PAGE as readonly string[]).includes(m.slug),
);
const IPHONE_BATTERY_FROM = Math.min(
  ...IPHONE_MODELS.map((m) => m.battery).filter((v): v is number => v !== null),
);
const batteryPriceRows: RepairPrice[] = [
  {
    name: "Cambio de batería iPhone",
    from: IPHONE_BATTERY_FROM,
    to: Math.max(...IPHONE_MODELS.map((model) => model.battery).filter((value): value is number => value !== null)),
    href: "/reparaciones/cambio-bateria-iphone-caba",
  },
  // Una fila por línea: el rango único de la marca mezclaba gama de entrada y alta.
  ...Object.entries(BRAND_REPAIR_PRICES).flatMap(([brand, prices]) =>
    prices.filter((price) => /bater/i.test(price.name)).map((price) => ({
      ...price,
      name: price.name.replace("batería", `batería ${brand.charAt(0).toUpperCase()}${brand.slice(1)}`),
      href: `/guias/reparacion-${brand}-buenos-aires`,
    })),
  ),
];

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";

export const metadata: Metadata = {
  title: "Cambio de batería de celular en CABA: cuándo y cuánto sale",
  description:
    `Cuándo conviene cambiar la batería del celular y cuánto sale: desde ${formatArsPrice(BATTERY_PRICE_FLOOR)}. En 1 a 2 horas con seña, en Recoleta y Belgrano.`,
  keywords: [
    "cambio batería celular Buenos Aires",
    "batería iPhone original",
    "batería Samsung certificada",
    "reemplazo batería celular CABA",
    "batería celular garantía",
    "service batería Recoleta",
    "batería original celular",
    "cambio batería express",
  ],
  authors: [{ name: "Team Celular" }],
  creator: "Team Celular",
  publisher: "Team Celular",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Cambio de Batería Celular Buenos Aires | Service Certificado",
    description:
      "Cambio de batería según modelo y repuesto disponible. En 1 a 2 horas con seña y stock.",
    type: "article",
    locale: "es_AR",
    url: "https://teamcelular.com/guias/cambio-bateria-celular",
    siteName: "Team Celular",
    images: [
      {
        url: "https://teamcelular.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Cambio de bateria de celular en Team Celular",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cambio de Batería Celular Buenos Aires",
    description: "Cambio de batería con repuesto y plazo confirmados antes de empezar. En 1 a 2 horas con seña y stock.",
    images: ["https://teamcelular.com/opengraph-image.png"],
  },
  alternates: {
    canonical: "https://teamcelular.com/guias/cambio-bateria-celular",
  },
};

const batterySignals = [
  {
    title: "Apagones inesperados",
    description: "El celular se apaga con 20-30% de batería restante, especialmente en climas fríos o con apps exigentes.",
  },
  {
    title: "Carga lenta o errática",
    description: "La carga tarda más de lo habitual o el porcentaje salta. Antes de atribuirlo a la batería, revisamos cable, cargador, puerto y consumo.",
  },
  {
    title: "Sobrecalentamiento",
    description: "El equipo se calienta excesivamente durante la carga o uso normal, especialmente en la zona de la batería.",
  },
  {
    title: "Duración reducida",
    description: "La autonomía bajó respecto de antes con un uso similar. Revisamos batería y consumo de aplicaciones para distinguir las causas.",
  },
  {
    title: "Hinchazón visible",
    description: "La tapa se levanta o la pantalla se separa del marco. Dejá de usarlo y cargarlo; no presiones la batería y traelo a revisar.",
  },
  {
    title: "Salud de batería baja",
    description: "Revisá el estado de batería y las recomendaciones del sistema cuando estén disponibles. Las estimaciones de apps Android no reemplazan una revisión técnica.",
  },
];

const batteryTypes = [
  {
    type: "Origen y documentación",
    description: "Antes de elegir, verificá qué pieza se ofrece para tu equipo. La procedencia informada debe respaldar cualquier afirmación de originalidad o certificación.",
    pros: ["Repuesto identificado en el presupuesto", "Cobertura informada en el presupuesto"],
  },
  {
    type: "Compatibilidad y capacidad",
    description: "La batería debe corresponder al modelo exacto. Confirmamos las características del repuesto disponible; una etiqueta comercial como AAA+ no demuestra por sí sola capacidad ni procedencia.",
    pros: ["Compatibilidad confirmada antes de instalar", "Precio y condiciones por escrito"],
  },
  {
    type: "Información de salud en iPhone",
    description: "La información de salud y los mensajes del historial de piezas dependen del modelo, del repuesto y de su verificación o vinculación. Te explicamos qué esperar antes de reparar.",
    pros: ["Funciones y límites informados", "Pruebas de carga y funcionamiento"],
  },
];

const replacementProcess = [
  {
    step: "1. Diagnóstico y verificación",
    detail: "Revisamos consumo, carga y la información de salud o ciclos que muestre el modelo. Si la falla requiere placa, se informa el costo y el plazo de esa revisión antes de continuar.",
  },
  {
    step: "2. Desmontaje profesional",
    detail: "Abrimos el equipo, desconectamos la batería de forma segura y verificamos que no haya daños en conectores o placa.",
  },
  {
    step: "3. Instalación de batería nueva",
    detail: "Instalamos el repuesto presupuestado y aprobado, con la fijación correspondiente al modelo, y revisamos sus conexiones.",
  },
  {
    step: "4. Calibración y pruebas",
    detail: "Probamos carga, temperatura y funcionamiento. Te informamos qué datos de salud y mensajes de pieza muestra ese equipo tras el cambio.",
  },
];

const faqBattery = [
  {
    question: "¿Vale la pena cambiar la batería o conviene comprar otro celular?",
    answer:
      "Si la falla está en la batería y el resto del equipo funciona bien, compará el presupuesto con el costo de reemplazar el celular. Si además hay pantalla rota o falla de placa, conviene considerar el total. La autonomía después del cambio depende del modelo, del repuesto y del uso.",
  },
  {
    question: "¿Cuánto dura una batería nueva de celular?",
    answer: `La vida útil depende del modelo, del repuesto, del uso y de la temperatura; no corresponde prometer la misma cantidad de años o ciclos para todos. Como referencia de diseño de Apple en condiciones ideales, iPhone 14 y anteriores están diseñados para conservar el 80 % de capacidad tras 500 ciclos completos, e iPhone 15 y posteriores tras 1000. Esas cifras no garantizan la duración de cualquier batería de reemplazo.`,
  },
  {
    question: "¿Pierdo datos al cambiar la batería?",
    answer: "El cambio de batería no requiere borrar fotos, contactos ni aplicaciones. Recomendamos respaldar los datos antes de cualquier reparación. Si el diagnóstico indica otro procedimiento que pueda afectarlos, te lo consultamos antes de avanzar.",
  },
  {
    question: "¿Qué diferencia hay entre una batería original y una compatible?",
    answer: `Una pieza original debe tener un origen verificable; que un proveedor también fabrique para una marca no basta para identificarla como original. Una compatible es una alternativa fabricada para un modelo concreto: confirmamos procedencia, compatibilidad y condiciones antes de instalarla. En iPhone, los mensajes de pieza y la información de salud dependen del modelo, del repuesto y de su verificación o vinculación; te explicamos qué se puede conservar en tu caso.`,
  },
  {
    question: "¿Cuánto tiempo tarda el cambio de batería?",
    answer: "1 a 2 horas si reservás con una seña y el repuesto está en stock. Si no, unas 4 horas, siempre que lo traigas antes de las 13. El trabajo incluye diagnóstico, desmontaje, instalación y test completo.",
  },
  {
    question: "¿La batería nueva viene con garantía?",
    answer: BATTERY_WARRANTY_MESSAGE,
  },
];

export default function BatteryReplacementGuide() {
  return (
    <div className="w-full overflow-x-clip bg-tc-canvas text-tc-silk">
      <ArticleSchema
        title="Cambio de batería de celular: cuándo conviene y cuánto sale en CABA"
        description="Cambio de batería en CABA con repuesto y precio confirmados antes de reparar. Plazo de 1 a 2 horas con seña y stock."
        publishedTime="2024-11-30T00:00:00Z"
        modifiedTime="2026-12-28T00:00:00Z"
        image="https://teamcelular.com/opengraph-image.png"
        url="https://teamcelular.com/guias/cambio-bateria-celular"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Guías", url: `${SITE_URL}/guias` },
          { name: "Cambio de batería", url: `${SITE_URL}/guias/cambio-bateria-celular` },
        ]}
      />
      <article>
        <header className="tc-section !pb-0 !pt-6">
          <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm text-tc-ash">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-tc-paper">Inicio</Link>
            <span aria-hidden>/</span>
            <Link href="/guias" className="inline-flex min-h-11 items-center hover:text-tc-paper">Guías</Link>
            <span aria-hidden>/</span>
            <span>Cambio de batería</span>
          </nav>
          <h1 className="tc-display mt-6 max-w-5xl">Cambio de batería de celular: cuándo conviene y cuánto sale en CABA</h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="text-pretty text-[19px] leading-relaxed text-tc-ash">
                Cambiar la batería del celular sale desde {formatArsPrice(ANDROID_BATTERY_FROM)} en Samsung, Motorola
                y Xiaomi, y desde {formatArsPrice(IPHONE_BATTERY_FROM)} en iPhone. Conviene si dura mucho menos que
                antes, se apaga con carga o la batería se hinchó. Primero revisamos el consumo y el puerto, porque
                la falla puede ser otra. Si reservás con una seña y hay repuesto en stock, lleva{" "}
                <strong className="font-semibold text-tc-silk">1 a 2 horas</strong>, en Paraguay 2451 (Recoleta) o
                Amenábar 2032 (Belgrano).
              </p>
              <Link href="/reparaciones/cambio-bateria-caba" className="tc-link mt-3 inline-flex min-h-11 items-center text-[17px] font-semibold underline underline-offset-4">Ver el servicio de cambio de batería en CABA</Link>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/presupuesto-reparacion" className="tc-btn tc-btn-primary">Solicitar cambio de batería</Link>
                <BranchWhatsAppButton
                  ctaName="guide_battery_hero_whatsapp"
                  ctaLocation="guide_battery_hero"
                  message="Necesito cambiar la batería de mi celular"
                  className="tc-btn tc-btn-ghost"
                >
                  Consultar por WhatsApp
                </BranchWhatsAppButton>
              </div>
              <div className="mt-6"><GuideByline modifiedTime="2026-12-28T00:00:00Z" tone="light" /></div>
            </div>
            <div>
              <p className="text-pretty text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.25]">
                ¿Tenés un iPhone? Mirá cuánto sale la batería de tu modelo.
              </p>
              <p className="tc-body mt-3">El cambio no requiere borrar datos; recomendamos respaldo previo.</p>
              <p className="mt-5 text-[15px] leading-8 text-tc-ash">
                {IPHONE_BATTERY_PAGES.map((model, i) => (
                  <Fragment key={model.slug}>
                    {i > 0 && " · "}
                    <Link href={`/reparaciones/iphone/${model.slug}`} className="tc-link whitespace-nowrap underline underline-offset-4">
                      {model.name} {batteryPrefix(model)}{priceLabel(model.battery)}
                    </Link>
                  </Fragment>
                ))}
                {" · "}
                <Link href="/reparaciones/cambio-bateria-iphone-caba" className="tc-link underline underline-offset-4">Todos los modelos de iPhone</Link>
              </p>
              <p className="mt-3 text-[15px] text-tc-ash">
                En Xiaomi, mirá qué vemos en el taller con la batería del{" "}
                <Link href="/reparaciones/xiaomi/redmi-note-13" className="tc-link underline underline-offset-4">Redmi Note 13</Link>.
              </p>
            </div>
          </div>
        </header>

        <div className="tc-section">
        <RepairPriceTable
          brand="baterías de celular"
          prices={batteryPriceRows}
          updatedLabel={PRICES_UPDATED_LABEL}
          title="¿Cuánto cuesta cambiar la batería del celular en CABA?"
          timingText="Cambio de batería en 1 a 2 horas si reservás con una seña y hay repuesto en stock. Confirmamos el plazo según modelo y diagnóstico."
        />
        <p className="text-sm text-tc-graphite dark:text-tc-ash">
          <Link href="/reparaciones/cambio-bateria-caba" className="underline underline-offset-4">Cómo trabajamos el cambio de batería</Link>.
        </p>
        </div>

        <section className="tc-section grid items-start gap-8 !pt-0 lg:grid-cols-2 lg:gap-14">
          <Image
            src="/images/guias/fallas/bateria.webp"
            alt="Ilustración de un celular abierto, con la batería en el centro y la placa arriba"
            width={800} height={600} sizes="(min-width: 1024px) 540px, 100vw"
            className="tc-fade-edges aspect-[4/3] w-full object-cover lg:sticky lg:top-28"
          />
          <div>
            <h2 className="tc-heading">¿Cuándo cambiar la batería de tu celular?</h2>
            <Rows stacked className="mt-8" items={batterySignals.map(({ title, description }) => ({ title, text: description }))} />
            <p className="tc-body mt-6">
              ¿Calienta de más? Mirá{" "}
              <Link href={INFO_GUIDES.calor.path} className="tc-link underline underline-offset-4">por qué se calienta el celular</Link>.
              Si pensás cambiarla vos, leé antes{" "}
              <Link href={INFO_GUIDES.sacarBateria.path} className="tc-link underline underline-offset-4">cómo se saca la batería</Link>.
            </p>
          </div>
        </section>

        <section className="w-full bg-tc-silk text-tc-charcoal">
          <div className="tc-section">
            <h2 className="tc-heading !text-tc-charcoal">Qué revisar antes de elegir una batería</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
              {batteryTypes.map((battery) => (
                <div key={battery.type} className="border-t border-tc-steel pt-5">
                  <h3 className="tc-subheading !text-tc-charcoal">{battery.type}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-tc-graphite">{battery.description}</p>
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-[16px] leading-relaxed text-tc-charcoal marker:text-tc-action">
                    {battery.pros.map((pro) => <li key={pro}>{pro}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-10 text-sm leading-6 text-tc-graphite">
              Fuentes: <a href="https://support.apple.com/es-es/103269" className="underline underline-offset-4">Apple: baterías originales e información de piezas</a> y{" "}
              <a href="https://support.apple.com/es-es/106348" className="underline underline-offset-4">Apple: salud, rendimiento y ciclos según modelo</a>.
            </p>
          </div>
        </section>

        <section className="tc-section">
          <h2 className="tc-heading">Proceso de cambio de batería</h2>
          <ol className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {replacementProcess.map((process) => (
              <li key={process.step}>
                <h3 className="tc-subheading">{process.step}</h3>
                <p className="tc-body mt-2">{process.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="tc-section !pt-0">
          <h2 className="tc-heading">Preguntas frecuentes sobre cambio de batería</h2>
          <Rows className="mt-10" items={faqBattery.map(({ question, answer }) => ({ title: question, text: answer }))} />
          <p className="tc-body mt-8 max-w-3xl">
            {REVIEW_COST_MESSAGE} Si requiere revisión de placa, cuesta de {PLACA_REVISION_RANGE}, con informe en hasta 72 horas hábiles. Se cobra aunque no se repare y se descuenta si aceptás el arreglo, que lleva semanas y se presupuesta por escrito.
          </p>
        </section>

        <div className="tc-section !pt-0"><GuideInterlinkSection currentGuide="/guias/cambio-bateria-celular" /></div>

        <ClosingCta title="¿Tu celular necesita batería nueva?" text="Decinos marca y modelo. Confirmamos repuesto, stock y plazo antes de empezar.">
          <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="guide_next_budget_cambio_bateria_celular" ctaLocation="guide_article_interlink" ctaVariant="primary" className="tc-btn tc-btn-primary">
            Pedir presupuesto
          </TrackedCtaLink>
          <BranchWhatsAppButton ctaName="guide_next_whatsapp_cambio_bateria_celular" ctaLocation="guide_article_interlink" message="Hola Team Celular, leí la guía de cambio de batería. Quiero consultar el precio para mi celular. Modelo: __." className="tc-btn tc-btn-ghost">
            Consultar por WhatsApp
          </BranchWhatsAppButton>
        </ClosingCta>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPageJsonLd(faqBattery)) }}
        />
      </article>
    </div>
  );
}
