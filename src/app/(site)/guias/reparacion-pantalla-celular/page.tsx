import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import Image from "next/image";
import Link from "next/link";
import { deliveryTimesText } from "@/lib/workshopStats";
import type { Metadata } from "next";
import ArticleSchema from "@/components/seo/ArticleSchema";
import { ComparisonTable } from "@/components/seo/ComparisonGuidePage";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import GuideInterlinkSection from "@/components/seo/GuideInterlinkSection";
import ClosingCta from "@/components/brand/ClosingCta";
import Rows from "@/components/brand/Rows";
import { faqPageJsonLd, serializeJsonLd } from "@/lib/jsonLd";
import { REVIEW_COST_MESSAGE, SCREEN_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import { INFO_GUIDES } from "@/lib/infoGuides";
import GuideByline from "@/components/seo/GuideByline";
import RepairPriceTable from "@/components/seo/RepairPriceTable";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import RepairPriceInquiry from "@/components/repairs/RepairPriceInquiry";
import { BRAND_REPAIR_PRICES, PRICES_UPDATED_LABEL, formatArsPrice } from "@/lib/repairPrices";
import { IPHONE_MODELS, IPHONE_MODELS_WITH_PAGE, IPHONE_NO_WARNING_MESSAGE, IPHONE_PRICES_UPDATED, getIphoneModel, lowestScreenPrice, screenOptionsText } from "@/app/(site)/reparaciones/iphone/iphoneModels";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";

// SXO 2026-09: la guia recibia busquedas de compra ("cambio de pantalla") sin
// mostrar un precio y convertia 0%. Solo pantallas de marcas con precio cargado.
const SCREEN_PRICE_GROUPS = [
  ...Object.entries(BRAND_REPAIR_PRICES).map(([brand, prices]) => ({
    id: brand,
    brand: `${brand[0].toUpperCase()}${brand.slice(1)}`,
    href: `/guias/reparacion-${brand}-buenos-aires`,
    updatedLabel: PRICES_UPDATED_LABEL,
    title: `Pantallas ${brand[0].toUpperCase()}${brand.slice(1)}: precios por familia`,
    prices: prices.filter((p) => p.name.startsWith("Cambio de pantalla")).map((p) => ({
      ...p,
      href: `/guias/reparacion-${brand}-buenos-aires`,
    })),
  })),
  {
    id: "iphone",
    brand: "iPhone",
    href: "/guias/reparacion-iphone-buenos-aires",
    updatedLabel: IPHONE_PRICES_UPDATED,
    title: "Pantallas iPhone: precio por modelo",
    prices: IPHONE_MODELS.flatMap((model) => model.screen === null ? [] : [{
      name: model.name,
      from: lowestScreenPrice(model) ?? model.screen,
      to: model.screen,
      href: IPHONE_MODELS_WITH_PAGE.some((slug) => slug === model.slug)
        ? `/reparaciones/iphone/${model.slug}`
        : undefined,
    }]),
  },
];
const SCREEN_FROM = formatArsPrice(Math.min(...SCREEN_PRICE_GROUPS.flatMap((group) => group.prices.map((price) => price.from))));
// Respuesta con rangos para que un buscador o una IA la cite completa.
// La primera fila de cada marca es la pantalla de su línea de mayor volumen.
const screenRange = (brand: string) => {
  const { from, to } = BRAND_REPAIR_PRICES[brand][0];
  return `de ${formatArsPrice(from)} a ${formatArsPrice(to)}`;
};
const SCREEN_ANSWER = `En Team Celular (Recoleta y Belgrano, CABA), arreglar la pantalla de un celular cuesta ${screenRange("samsung")} en Samsung Galaxy A y M, ${screenRange("motorola")} en Motorola Moto E y G, y ${screenRange("xiaomi")} en Xiaomi Redmi, Note y POCO.`;
// Único modelo con las dos calidades confirmadas por el negocio: sirve de ejemplo.
const IPHONE_13 = getIphoneModel("13")!;

export const metadata: Metadata = {
  title: "Cambio de Pantalla de Celular: Precios por Marca en CABA",
  description:
    `Arreglar la pantalla del celular sale desde ${SCREEN_FROM}. Precios por marca y modelo, y qué cambia entre original, OLED e InCell. Recoleta y Belgrano.`,
  keywords: [
    "cambio pantalla celular Buenos Aires",
    "pantalla iPhone original",
    "pantalla original vs Soft OLED vs InCell",
    "display Samsung OLED",
    "reparación pantalla CABA",
    "cambio modulo display",
    "pantalla celular garantía",
    "True Tone iPhone",
    "cambio pantalla express",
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
    title: "Cambio de Pantalla de Celular: Precios por Marca en CABA",
    description:
      `Precios por marca desde ${SCREEN_FROM}, según modelo y repuesto. Confirmá precio y stock en Recoleta o Belgrano.`,
    type: "article",
    locale: "es_AR",
    url: "https://teamcelular.com/guias/reparacion-pantalla-celular",
    siteName: "Team Celular",
    images: [
      {
        url: "https://teamcelular.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Cambio de pantalla de celular en Team Celular",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cambio de Pantalla Celular Buenos Aires",
    description: `Precios por marca desde ${SCREEN_FROM}. Consultá modelo, repuesto y stock por WhatsApp.`,
    images: ["https://teamcelular.com/opengraph-image.png"],
  },
  // Se canonicalizo hacia /reparaciones/cambio-pantalla-caba y se revirtio:
  // GSC muestra 14% de solapamiento de queries entre ambas (12 de 86). Esta
  // guia atiende intencion informativa ("cuanto demora un cambio de pantalla",
  // "cuantas veces se puede cambiar") y la pagina de servicio, transaccional.
  // Ademas rinde mas: 1524 impresiones y 7 clicks en 13 dias contra 233 y 10.
  alternates: {
    canonical: `${SITE_URL}/guias/reparacion-pantalla-celular`,
  },
};

const damageTypes = [
  {
    title: "Pantalla rota o quebrada",
    description: "Vidrio frontal con grietas, astillas o completamente destrozado. El touch puede funcionar o no.",
    urgency: "Reparar pronto para evitar cortes",
  },
  {
    title: "Touch no responde",
    description: "La pantalla se ve bien pero no responde al tacto, responde parcialmente o tiene zonas muertas.",
    urgency: "Reparación urgente",
  },
  {
    title: "Manchas o líneas en display",
    description: "Manchas negras, líneas verticales/horizontales, pixeles muertos o colores distorsionados.",
    urgency: "Puede empeorar con el tiempo",
  },
  {
    title: "Pantalla negra (no enciende)",
    description: "El celular funciona (suena, vibra) pero la pantalla permanece negra o muy tenue.",
    urgency: "Reparación inmediata",
  },
  {
    title: "Pantalla despegada o levantada",
    description: "El display se separa del marco, puede ser por golpe, batería hinchada o adhesivo deteriorado.",
    urgency: "Riesgo de daño mayor",
  },
  {
    title: "Brillo bajo o parpadeo",
    description: "Brillo muy bajo incluso al máximo, parpadeo constante o backlight intermitente.",
    urgency: "Puede ser pantalla o placa",
  },
];

const replacementProcess = [
  {
    step: "1. Diagnóstico completo",
    detail: "Verificamos que el problema sea realmente la pantalla y no la placa lógica. Probamos touch, Face ID/Touch ID, sensores de proximidad y cámaras. Fotografiamos el estado inicial.",
    duration: "15-20 min",
  },
  {
    step: "2. Desmontaje profesional",
    detail: "Abrimos el equipo, desconectamos batería por seguridad, removemos pantalla dañada y verificamos estado de conectores flex.",
    duration: "20-30 min",
  },
  {
    step: "3. Transferencia de componentes",
    detail: "Según el modelo, conservamos o transferimos los componentes necesarios y revisamos el estado de los sensores originales. Te avisamos si el golpe dañó alguna función antes de avanzar.",
    duration: "15-25 min",
  },
  {
    step: "4. Instalación y calibración",
    detail: "Instalamos la pantalla, conectamos los flex y renovamos el adhesivo. La configuración o calibración depende del modelo y del repuesto; abrir el equipo no garantiza recuperar la resistencia al agua original.",
    duration: "20-30 min",
  },
  {
    step: "5. Test de calidad",
    detail: "Probamos touch en todas las zonas, Face ID/Touch ID, sensores, brillo y colores, y te informamos la cobertura en el presupuesto.",
    duration: "15 min",
  },
];

const quickAnswers = [
  {
    question: "¿Cuánto cuesta cambiar la pantalla de un celular?",
    answer: `${SCREEN_ANSWER} El importe depende del modelo y del repuesto disponible. La tabla de esta guía muestra rangos por familia; por WhatsApp te confirmamos el precio para tu equipo, el stock y el plazo antes de avanzar.`,
  },
  {
    question: "¿Se puede cambiar la pantalla de un celular?",
    answer:
      "Sí. En casi todos los modelos actuales la pantalla se cambia sin tocar la placa, siempre que el golpe no haya dañado el conector ni el flex. En Team Celular (Paraguay 2451, Recoleta) lo confirmamos en el diagnóstico y el cambio sale en 2 a 4 horas si hay repuesto en stock.",
  },
  {
    question: "¿Cambio de pantalla y cambio de módulo es lo mismo?",
    answer:
      "En la mayoría de los celulares actuales, sí. El vidrio, el táctil y el display vienen pegados de fábrica en una sola pieza llamada módulo, así que cambiar la pantalla es cambiar el módulo completo. En Team Celular siempre cambiamos el módulo entero: separar solo el vidrio tiene riesgo de dañar el display y muchas veces cuesta casi lo mismo. Por eso, si falla el táctil del módulo, el arreglo sale lo mismo que cambiar la pantalla.",
  },
  {
    question: "¿Cuando se cambia la pantalla se borra todo?",
    answer:
      "No. Fotos, chats y apps están guardados en la memoria de la placa, no en la pantalla, y el cambio de módulo no toca la placa. Igual recomendamos hacer backup antes de traerlo, porque un equipo golpeado puede tener otra falla escondida.",
  },
  {
    question: "¿Cuántas veces se puede cambiar la pantalla de un celular?",
    answer:
      "No hay un límite fijo. Lo que se desgasta es el conector de la placa y el marco, y los revisamos bajo microscopio en cada cambio.",
  },
];

const faqScreen = [
  ...quickAnswers,
  {
    question: "¿Se pierde Face ID o Touch ID al cambiar la pantalla?",
    answer: "Depende del modelo, del repuesto y del estado de los sensores originales. Revisamos Face ID o Touch ID antes y después del cambio y te explicamos las funciones que se pueden conservar antes de aprobar el trabajo. Cambiar la pantalla no repara un sensor dañado por el golpe.",
  },
  {
    question: "¿Qué es True Tone y se puede mantener?",
    answer: "True Tone ajusta el color de la pantalla del iPhone según la luz ambiente. Su funcionamiento después del cambio depende del modelo, del repuesto y de la configuración o calibración necesaria. Te confirmamos las condiciones de la opción disponible para tu equipo.",
  },
  {
    question: "¿Cuánto tiempo tarda el cambio de pantalla?",
    answer: `De 2 a 4 horas si el repuesto está en stock. Si hay que pedirlo, te confirmamos el plazo al cotizar. ${deliveryTimesText("screen")}`,
  },
  {
    question: "¿La pantalla nueva viene con garantía?",
    answer: SCREEN_WARRANTY_MESSAGE,
  },
  {
    question: "¿Puedo usar el celular normalmente después del cambio?",
    answer: "Seguí los cuidados y el tiempo de asentamiento que te indiquemos según el adhesivo utilizado. Renovar el adhesivo no garantiza recuperar la resistencia al agua de fábrica; evitá exponer el equipo a líquidos.",
  },
  {
    question: "¿Qué diferencia hay entre pantalla original, Soft OLED e InCell?",
    answer: "Original describe la procedencia y requiere confirmar la condición de la pieza. Soft OLED es una alternativa OLED flexible; InCell, en estas ofertas de repuestos, es LCD. La compatibilidad, funciones, configuración y precio instalado se confirman para cada modelo. No todas las opciones están disponibles para todos los equipos.",
  },
  {
    question: "¿Todas las pantallas llamadas originales son nuevas?",
    answer: "No. Pedí que se indique si la pantalla es nueva, usada o reacondicionada, su procedencia y qué proceso de instalación o configuración requiere. El nombre comercial no reemplaza el detalle del presupuesto ni las pruebas del equipo.",
  },
];

export default function ScreenReplacementGuide() {
  return (
    <div className="w-full overflow-x-clip bg-tc-canvas text-tc-silk">
      <ArticleSchema
        title="Cambio de pantalla de celular: precios por marca en CABA"
        description={`Precios de cambio de pantalla desde ${SCREEN_FROM}, según modelo y repuesto. Consulta por WhatsApp en Recoleta y Belgrano.`}
        publishedTime="2024-11-30T00:00:00Z"
        modifiedTime="2026-12-22T00:00:00Z"
        image="https://teamcelular.com/opengraph-image.png"
        url="https://teamcelular.com/guias/reparacion-pantalla-celular"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Guías", url: `${SITE_URL}/guias` },
          { name: "Cambio de pantalla", url: `${SITE_URL}/guias/reparacion-pantalla-celular` },
        ]}
      />
      <article>
        <header className="tc-section !pb-0 !pt-6">
          <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm text-tc-ash">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-tc-paper">Inicio</Link>
            <span aria-hidden>/</span>
            <Link href="/guias" className="inline-flex min-h-11 items-center hover:text-tc-paper">Guías</Link>
            <span aria-hidden>/</span>
            <span>Cambio de pantalla</span>
          </nav>
          <h1 className="tc-display mt-6 max-w-5xl">Cambio de pantalla de celular: precios y opciones para tu modelo</h1>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="text-pretty text-[19px] leading-relaxed text-tc-ash">
                {SCREEN_ANSWER}{" "}
                El precio cambia por el modelo y por la calidad del repuesto.
                Con repuesto en stock, el cambio suele llevar de 2 a 4 horas.
              </p>
              <p className="mt-4 text-[15px] text-tc-ash">Paraguay 2451, Recoleta · Amenábar 2032, Belgrano.</p>
              <div className="mt-3 flex flex-col items-start text-[17px]">
                <Link href="/reparaciones/cambio-pantalla-caba" className="tc-link inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Ver el servicio de cambio de pantalla en CABA</Link>
                <Link href="#precios-pantalla" className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">Ver precios por marca y modelo</Link>
                <Link href="#comparar-pantallas" className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">Comparar original, OLED e InCell</Link>
              </div>
              <div className="mt-3"><GuideByline modifiedTime="2026-12-22T00:00:00Z" tone="light" /></div>
            </div>
            <div>
          <RepairPriceInquiry
            repair="cambiar la pantalla de mi celular"
            symptoms={["Vidrio roto", "Líneas o manchas", "Táctil no responde", "Pantalla negra", "Pantalla levantada"]}
            ctaName="screen_guide_price_whatsapp"
            ctaLocation="screen_guide_hero"
          />
            </div>
          </div>
        </header>

        <section id="precios-pantalla" className="tc-section scroll-mt-24 space-y-10">
          <nav aria-label="Precios de pantalla por marca" className="flex flex-wrap gap-3">
            {SCREEN_PRICE_GROUPS.map((group) => (
              <Link key={group.id} href={`#precios-pantalla-${group.id}`} className="inline-flex min-h-11 items-center rounded-full border border-tc-line px-4 py-2 font-semibold text-tc-link-ink underline underline-offset-4 dark:border-tc-graphite dark:text-tc-link">{group.brand}</Link>
            ))}
          </nav>
          {SCREEN_PRICE_GROUPS.map((group, index) => (
            <section key={group.id} id={`precios-pantalla-${group.id}`} className="scroll-mt-24 space-y-3">
              <RepairPriceTable
                brand={group.brand}
                prices={group.prices}
                updatedLabel={group.updatedLabel}
                title={group.title}
                timingText={index === 0 ? "El cambio suele llevar de 2 a 4 horas con repuesto en stock. Confirmá disponibilidad y plazo para tu modelo." : group.id === "iphone" ? "Donde hay dos valores, el menor es la referencia con pantalla InCell y el mayor, el precio con la otra opción de pantalla." : ""}
                showIntroduction={index === 0}
              />
              <Link href={group.href} className="inline-flex min-h-11 items-center font-semibold text-tc-link-ink underline underline-offset-4 dark:text-tc-link">Ver reparaciones de {group.brand}</Link>
            </section>
          ))}
          <BranchWhatsAppButton
            ctaName="screen_guide_prices_whatsapp"
            ctaLocation="screen_guide_prices"
            message="Hola Team Celular, vi la tabla de precios de pantallas. Quiero confirmar el precio y el stock para mi modelo."
            className="tc-btn tc-btn-primary w-full sm:w-auto"
          >
            Confirmar precio de mi pantalla
          </BranchWhatsAppButton>
        </section>

        <section className="tc-section grid gap-8 !pt-0 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <h2 className="tc-heading">Lo que más nos preguntan antes de cambiar la pantalla</h2>
            <p className="tc-body mt-5">
              El cambio de pantalla no borra los datos. Antes de reparar revisamos si el daño está en el
              módulo, en el flex o en la placa, y te confirmamos el precio. El plazo depende del stock y del diagnóstico.
            </p>
            <Link href="/reparaciones/cambio-pantalla-caba" className="tc-link mt-4 inline-flex min-h-11 items-center text-[17px]">Cómo trabajamos el cambio de pantalla ›</Link>
          </div>
          <Rows stacked items={quickAnswers.map(({ question, answer }) => ({ title: question, text: answer }))} />
        </section>

        <section className="tc-section grid items-start gap-8 !pt-0 lg:grid-cols-2 lg:gap-14">
          <div className="lg:order-2 lg:sticky lg:top-28">
            <Image
              src="/images/guias/fallas/pantalla.webp"
              alt="Ilustración de un celular con el vidrio, la pantalla y el cuerpo separados en capas"
              width={800} height={600} sizes="(min-width: 1024px) 540px, 100vw"
              className="tc-fade-edges aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <h2 className="tc-heading">Tipos de daños en pantallas de celular</h2>
            <Rows stacked className="mt-8" items={damageTypes.map(({ title, description, urgency }) => ({ title, text: description, note: urgency }))} />
            <p className="tc-body mt-6">
              ¿Se rompió el vidrio de atrás? Es otro trabajo: mirá el{" "}
              <Link href="/reparaciones/cambio-tapa-caba" className="tc-link underline underline-offset-4">cambio de tapa trasera</Link>.
              Si ves rayas o la imagen titila, leé{" "}
              <Link href="/guias/pantalla-con-lineas-causas-reparacion" className="tc-link underline underline-offset-4">por qué salen líneas en la pantalla</Link>.
              Para saber si falla el táctil, probalo con los{" "}
              <Link href={INFO_GUIDES.codigos.path} className="tc-link underline underline-offset-4">códigos de prueba de tu marca</Link>.
            </p>
          </div>
        </section>

        <section id="comparar-pantallas" className="tc-section scroll-mt-24 space-y-6 text-tc-ash">
          <h2 className="tc-heading max-w-4xl">Pantalla original, Soft OLED, Hard OLED o InCell: ¿qué conviene?</h2>
          <p className="tc-body max-w-[75ch]">Si tu iPhone trae OLED, una OLED alternativa se parece más a la de fábrica. La InCell cuesta menos, pero es LCD y pierde contraste. La original conviene si priorizás la procedencia de la pieza y aceptás pagar más. En un iPhone que ya trae LCD, como el 11, la diferencia con una InCell es menor.</p>
          <p className="tc-body max-w-[75ch]">Para comparar presupuestos de iPhone, separá procedencia y tecnología. Original indica el origen de una pieza; OLED y LCD describen tecnologías de pantalla. En los repuestos ofrecidos como InCell hablamos de una alternativa LCD, no de OLED. Soft OLED y Hard OLED son dos construcciones de panel OLED. Ningún nombre comercial garantiza por sí solo todas las funciones del teléfono.</p>
          <ComparisonTable caption="Opciones de pantalla: disponibilidad y resultado a confirmar para cada modelo" columns={["Criterio", "Original", "Soft OLED", "Hard OLED", "InCell LCD"]} rows={[
            { label: "Qué describe", values: ["Procedencia: confirmar si es nueva, usada o reacondicionada.", "Panel OLED alternativo con sustrato flexible.", "Panel OLED alternativo con sustrato rígido.", "Conjunto LCD alternativo con tecnología in-cell."] },
            { label: "Qué conviene comprobar", values: ["Origen, condición, compatibilidad y proceso de configuración.", "Proveedor, ajuste, brillo y funciones para el modelo.", "Ajuste, terminación y condiciones de uso para el modelo.", "Compatibilidad, brillo, contraste y funciones frente al panel de fábrica."] },
            { label: "Cuándo compararla", values: ["Si priorizás una pieza de procedencia original verificable.", "Si el modelo trae OLED y querés evaluar una alternativa OLED.", "Si existe una opción para tu modelo y querés comparar su costo y condiciones.", "Si priorizás presupuesto y aceptás las diferencias explicadas para tu equipo."] },
            { label: "Lo que no asegura el nombre", values: ["Que sea nueva, que esté configurada o que no tenga desgaste previo.", "Funciones idénticas al original ni calibración automática.", "Un precio o una resistencia universal frente a Soft OLED.", "Equivalencia a OLED ni un resultado igual en todos los modelos."] },
          ]} />
          <p className="tc-body max-w-[75ch]">Así cambia el precio en un {IPHONE_13.name}. {screenOptionsText(IPHONE_13)}</p>
          <p className="tc-body max-w-[75ch]">No todos los iPhone traen OLED: por ejemplo, el <a href="https://www.apple.com/la/iphone/compare/?modelList=iphone-11,iphone-11-pro" className="tc-link underline underline-offset-4" rel="noopener noreferrer">iPhone 11 común usa LCD y el 11 Pro usa OLED</a>. En Android también cambia según el modelo exacto. No recomendamos una tecnología por el nombre de una familia completa. Los rangos de Android de esta guía son referencias del catálogo publicado; no son un tarifario de cada calidad de panel.</p>
          <BranchWhatsAppButton ctaName="screen_comparison_whatsapp" ctaLocation="screen_comparison_after_table" message="Hola Team Celular, quiero comparar pantallas original, OLED o InCell para mi equipo. Marca y modelo: __. Falla: __. Quiero saber el precio instalado y las funciones de cada opción." className="tc-btn tc-btn-primary w-full sm:w-auto">Comparar opciones para mi modelo</BranchWhatsAppButton>
          <h3 className="tc-subheading pt-4">¿Original significa nuevo y sin avisos?</h3>
          <p className="tc-body max-w-[75ch]">No necesariamente. Pedí que se aclare si la pieza es nueva, retirada de otro equipo o reacondicionada. Una pantalla reacondicionada puede conservar un panel original con otras partes reemplazadas; la palabra original, sola, no explica ese trabajo ni el estado del conjunto. La configuración necesaria depende del iPhone y de la pieza utilizada.</p>
          <p className="tc-body max-w-[75ch]">Apple explica cómo consultar el historial de piezas y servicios en los modelos compatibles y qué mensajes pueden aparecer. {IPHONE_NO_WARNING_MESSAGE} Si ya lo tenés por un cambio hecho en otro lugar, hay que revisar ese equipo: no prometemos borrarlo. Revisamos antes de reparar qué funciones se pueden conservar y qué debe quedar asentado en el presupuesto.</p>
          <h3 className="tc-subheading pt-4">¿Qué probamos antes de entregar la pantalla?</h3>
          <p className="tc-body max-w-[75ch]">Probamos imagen, brillo, respuesta táctil y las funciones relacionadas con el trabajo. El estado previo de sensores, flex y cámaras importa: cambiar el display no repara por sí solo un sensor dañado. True Tone, funciones de pantalla y configuración se confirman según modelo y repuesto; no dependen solo de que la etiqueta diga OLED.</p>
          <p className="tc-body max-w-[75ch]">La apertura tampoco garantiza recuperar la resistencia al agua de fábrica. Preguntá por el adhesivo y los cuidados que correspondan al trabajo. Si el costo del módulo te hace dudar, compará el presupuesto con <Link href="/guias/reparar-celular-o-comprar-otro" className="tc-link underline underline-offset-4">la alternativa de comprar otro celular</Link>. Si tenés cobertura vigente, revisá primero <Link href="/guias/presupuesto-service-oficial-segunda-opinion" className="tc-link underline underline-offset-4">el canal oficial y las opciones independientes</Link>.</p>
          <h3 className="tc-subheading pt-4">¿Qué fuentes usamos para esta comparación?</h3>
          <p className="max-w-[90ch] text-sm leading-7">Revisada el 15 de octubre de 2026. Fuentes: <a href="https://support.apple.com/es-lamr/103256" className="tc-link underline underline-offset-4" rel="noopener noreferrer">Apple: pantallas originales, funciones e historial de piezas</a>; <a href="https://www.phonerepairspares.com/products/screens-grade-guide" className="tc-link underline underline-offset-4" rel="noopener noreferrer">PRSPARES: clasificación de sus paneles Soft OLED, Hard OLED e InCell</a>. La clasificación del proveedor explica términos comerciales, no acredita las prestaciones de un repuesto instalado por Team. Confirmamos la pieza disponible y sus condiciones antes de cotizar.</p>
          <p className="tc-body max-w-[75ch]">Para cotizar tu equipo, consultá el <Link href="/reparaciones/cambio-pantalla-caba" className="tc-link underline underline-offset-4">servicio de cambio de pantalla en CABA</Link>. Indicá marca, modelo y falla: confirmamos las opciones disponibles, la condición del repuesto y el precio instalado antes de avanzar.</p>
        </section>

        <section className="tc-section !pt-0">
          <h2 className="tc-heading">Proceso de cambio de pantalla</h2>
          <ol className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {replacementProcess.map((process) => (
              <li key={process.step}>
                <h3 className="tc-subheading">{process.step}</h3>
                <p className="mt-1 text-[15px] text-tc-link">{process.duration}</p>
                <p className="tc-body mt-2">{process.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="tc-section !pt-0">
          <h2 className="tc-heading">Preguntas frecuentes sobre cambio de pantalla</h2>
          <Rows className="mt-10" items={faqScreen.slice(quickAnswers.length).map(({ question, answer }) => ({ title: question, text: answer }))} />
          <p className="tc-body mt-8 max-w-3xl">{REVIEW_COST_MESSAGE}</p>
        </section>

        <div className="tc-section !pt-0"><GuideInterlinkSection currentGuide="/guias/reparacion-pantalla-celular" /></div>

        <ClosingCta title="¿Tu pantalla está rota o no funciona?" text="Confirmá modelo, precio y stock con la sucursal que te quede más cerca.">
          <BranchWhatsAppButton
            ctaName="screen_guide_footer_whatsapp"
            ctaLocation="screen_guide_footer"
            message="Hola Team Celular, leí la guía de cambio de pantalla. Quiero consultar el precio para mi celular."
            className="tc-btn tc-btn-primary"
          >
            Consultar precio por WhatsApp
          </BranchWhatsAppButton>
          <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="guide_next_budget_reparacion_pantalla_celular" ctaLocation="guide_article_interlink" ctaVariant="primary" className="tc-btn tc-btn-ghost">
            Pedir presupuesto
          </TrackedCtaLink>
        </ClosingCta>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPageJsonLd(faqScreen)) }}
        />
      </article>
    </div>
  );
}
