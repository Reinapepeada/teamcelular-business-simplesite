import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import AuthorByline from "@/components/seo/AuthorByline";
import ClosingCta from "@/components/brand/ClosingCta";
import HeroReviews from "@/components/banners/HeroReviews";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import RepairFaqList from "@/components/repairs/RepairFaqList";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { BUSINESS_PROFILE, businessId } from "@/lib/businessProfile";
import { PRICE_REFERENCE_MESSAGE } from "@/lib/copyStandards";
import IphonePaymentOptions, { batteryPaymentOptions, screenPaymentOptions, type PaymentOption } from "@/components/repairs/IphonePaymentOptions";
import { PLACA_REVISION_RANGE } from "@/lib/repairPrices";
import {
  IPHONE_MODELS_WITH_PAGE,
  IPHONE_NO_WARNING_MESSAGE,
  IPHONE_PAYMENT_MESSAGE,
  IPHONE_PRICES_UPDATED,
  lowestScreenPrice,
  screenOptionsText,
  screenPriceLabel,
  batteryPrefix,
  IPHONE_CONTENT_REVIEWED,
  formatArs,
  getIphoneModel,
  getIphoneModelNotes,
  priceLabel,
} from "../iphoneModels";

export function generateStaticParams() {
  return IPHONE_MODELS_WITH_PAGE.map((model) => ({ model }));
}

/**
 * Sin esto, la ruta dinamica renderiza cualquier modelo del catalogo de
 * precios y quedan publicadas las 26 URLs, incluidas las que no tienen una
 * sola busqueda registrada. Solo existen las de generateStaticParams.
 */
export const dynamicParams = false;

function hasOwnPage(slug: string): boolean {
  return (IPHONE_MODELS_WITH_PAGE as readonly string[]).includes(slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ model: string }>;
}): Promise<Metadata> {
  const { model: slug } = await params;
  const model = getIphoneModel(slug);

  if (!model || !hasOwnPage(slug)) {
    return buildWebsiteMetadata({
      path: "/guias/reparacion-iphone-buenos-aires",
      title: "Modelo no encontrado | Team Celular",
      description: "Ese modelo de iPhone no tiene página propia.",
      robots: { index: false, follow: true },
    });
  }

  const path = `/reparaciones/iphone/${model.slug}`;
  // La descripción conserva los precios de la misma fuente que la página.
  const priceHint =
    model.screen !== null
      ? `Pantalla ${screenPriceLabel(model)}, batería ${batteryPrefix(model)}${priceLabel(model.battery)}, en efectivo.`
      : "Presupuesto el mismo día.";

  return buildWebsiteMetadata({
    path,
    // La consulta con demanda es "cambiar pantalla <modelo> precio": el precio va en el title.
    title:
      model.screen !== null
        ? model.screenAlternative
          ? `Cambio de Pantalla ${model.name} desde ${formatArs(lowestScreenPrice(model) ?? model.screen)} en CABA`
          : `Cambio de Pantalla ${model.name}: ${formatArs(model.screen)} en CABA`
        : `Reparación de ${model.name} en CABA | Team Celular`,
    description: `${priceHint} Reparamos ${model.name} en Recoleta y Belgrano, con garantía escrita de 90 días en cambios de piezas.`,
    keywords: [
      `reparacion ${model.name} caba`,
      `cambio de pantalla ${model.name}`,
      `cambio de bateria ${model.name}`,
      `precio pantalla ${model.name}`,
      `servicio tecnico ${model.name} buenos aires`,
    ],
    languages: { "es-AR": path },
  });
}

export default async function IphoneModelPage({
  params,
}: {
  params: Promise<{ model: string }>;
}) {
  const { model: slug } = await params;
  const model = getIphoneModel(slug);

  if (!model || !hasOwnPage(slug)) {
    notFound();
  }

  const SITE_URL = getSiteUrl();
  const pageUrl = `${SITE_URL}/reparaciones/iphone/${model.slug}`;
  const modelNotes = getIphoneModelNotes(model.slug);

  const repairs: { name: string; options: PaymentOption[]; priceText: string; time: string; detail: string }[] = [
    {
      name: "Cambio de pantalla",
      options: screenPaymentOptions(model),
      priceText: screenPriceLabel(model),
      time: "2 a 4 horas",
      detail: modelNotes
        ? `Pantalla de fábrica: ${modelNotes.panel}. Confirmamos la tecnología del repuesto disponible, la calibración y qué funciones conserva antes de instalar. No aparece el aviso de pieza desconocida.`
        : `Módulo completo del ${model.name}. Confirmamos repuesto, calibración y funciones antes de instalar. No aparece el aviso de pieza desconocida.`,
    },
    {
      name: "Cambio de batería",
      options: batteryPaymentOptions(model),
      priceText: `${batteryPrefix(model)}${priceLabel(model.battery)}`,
      time: "1 a 2 horas con seña",
      detail: "Antes medimos el consumo: si la batería está bien y el problema es otro, te lo decimos. No aparece el aviso de pieza desconocida.",
    },
    {
      name: "Puerto de carga",
      options: [{ name: "Flex de carga", cash: model.chargingFlex }],
      priceText: formatArs(model.chargingFlex),
      time: "2 a 3 horas",
      detail: `${modelNotes ? `Conector ${modelNotes.port}. ` : ""}Es el precio de cambiar el flex. Antes lo diagnosticamos: puede alcanzar con una limpieza técnica o necesitar trabajo en placa, que se presupuestan aparte.`,
    },
    {
      name: "Reparación de placa",
      options: [],
      priceText: priceLabel(null),
      time: "Revisión en hasta 72 h hábiles",
      detail: `Revisión de placa ${PLACA_REVISION_RANGE}, que se descuenta si se repara. Precio y plazo del arreglo por escrito.`,
    },
  ];

  const screenNote = screenOptionsText(model);

  const faqs = [
    {
      question: `¿Cuánto sale cambiar la pantalla del ${model.name}?`,
      answer:
        model.screen !== null
          ? `${model.screenAlternative ? `Desde ${formatArs(lowestScreenPrice(model) ?? model.screen)}` : formatArs(model.screen)} en efectivo en Team Celular, con módulo completo y garantía escrita de 90 días. Se cambia en 2 a 4 horas si hay repuesto en stock; antes te confirmamos la calidad del repuesto y qué funciones conserva.${screenNote ? ` ${screenNote}` : ""} ${IPHONE_PAYMENT_MESSAGE}`
          : `Se cotiza según el repuesto disponible. Te confirmamos precio, calidad del repuesto y plazo antes de reparar, con garantía escrita de 90 días.`,
    },
    {
      question: `¿Cuánto sale cambiar la batería del ${model.name}?`,
      answer:
        model.battery !== null
          ? `${model.batteryAmpsentrix ? `${formatArs(model.battery)} con batería económica y ${formatArs(model.batteryAmpsentrix)} con Ampsentrix` : formatArs(model.battery)}, en efectivo. Tarda 1 a 2 horas si la reservás con una seña y hay repuesto en stock. Tiene garantía escrita de 90 días. Antes medimos el consumo: si la batería está bien y la falla es otra, te lo decimos.`
          : `Se cotiza según el repuesto disponible. Antes medimos el consumo para confirmar que la falla es la batería.`,
    },
    {
      question: `¿Aparece el aviso de pieza desconocida en el ${model.name}?`,
      answer: `No. ${IPHONE_NO_WARNING_MESSAGE} En el presupuesto aclaramos si el repuesto es original o compatible.`,
    },
    {
      question: "¿Se borran mis datos al cambiar la pantalla o la batería?",
      answer:
        "No: cambiar la pantalla o la batería no borra la información del teléfono. Igual conviene tener un respaldo en iCloud antes de traerlo, por si aparece otra falla.",
    },
    {
      question: "¿Necesito turno?",
      answer: `No. Atendemos sin turno de ${BUSINESS_PROFILE.hours.text.toLowerCase()} en Paraguay 2451 (Recoleta) y Amenábar 2032 (Belgrano). Si querés confirmar el repuesto antes de ir, escribinos por WhatsApp.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: `Reparación de ${model.name} en CABA`,
    serviceType: "Reparación de celulares",
    url: pageUrl,
    areaServed: [
      { "@type": "City", name: "CABA" },
      { "@type": "City", name: "Buenos Aires" },
    ],
    provider: { "@id": businessId("organization") },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Reparaciones para ${model.name}`,
      itemListElement: repairs
        .filter((repair) => repair.options.length > 0)
        .map((repair) => ({
          // Con dos opciones de repuesto va el rango, en efectivo.
          ...(repair.options.length > 1
            ? { "@type": "AggregateOffer", lowPrice: String(repair.options[0].cash), highPrice: String(repair.options[1].cash), offerCount: 2 }
            : { "@type": "Offer", price: String(repair.options[0].cash) }),
          priceCurrency: "ARS",
          itemOffered: {
            "@type": "Service",
            name: `${repair.name} ${model.name}`,
            description: repair.detail,
          },
        })),
    },
  };

  return (
    <>
    <section className="w-full max-w-5xl px-6 py-14 pb-24 md:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Reparaciones", url: `${SITE_URL}/reparaciones` },
          { name: `iPhone ${model.name.replace("iPhone ", "")}`, url: pageUrl },
        ]}
      />

      <header>
        <span className="tc-eyebrow">
          Precio publicado
        </span>
        <h1 className="tc-display mt-6 text-tc-charcoal dark:text-tc-silk">
          Reparación de {model.name} en CABA
        </h1>

        <div className="mt-6 flex flex-wrap gap-4">
          <TrackedCtaLink
            href={`https://wa.me/5491151034595?text=${encodeURIComponent(
              `Hola Team Celular, quiero reparar mi ${model.name}. La falla es:`
            )}`}
            ctaName={`iphone_${model.slug}_whatsapp`}
            ctaLocation="iphone_model_hero"
            ctaVariant="whatsapp"
            external
            className="tc-btn tc-btn-primary"
          >
            Consultar por WhatsApp
          </TrackedCtaLink>
          <TrackedCtaLink
            href="/presupuesto-reparacion#solicitar-presupuesto"
            ctaName={`iphone_${model.slug}_budget`}
            ctaLocation="iphone_model_hero"
            ctaVariant="primary"
            className="tc-btn tc-btn-ghost"
          >
            Pedir presupuesto
          </TrackedCtaLink>
        </div>
        <HeroReviews />

        {modelNotes ? (
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-tc-graphite dark:text-tc-ash">
            {modelNotes.summary}
          </p>
        ) : null}

        {/* Respuesta autocontenida: entidad, precio, plazo, garantía y ubicación
            en el primer bloque de la página, que es de donde salen las citas. */}
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-tc-graphite dark:text-tc-ash">
          El cambio de pantalla de {model.name} cuesta{" "}
          <strong>{screenPriceLabel(model)}</strong> y el de batería{" "}
          <strong>{batteryPrefix(model)}{priceLabel(model.battery)}</strong>, en efectivo, en Team Celular, con sucursales en
          Paraguay 2451 (Recoleta) y Amenábar 2032 (Belgrano), CABA. La pantalla se
          resuelve en 2 a 4 horas y la batería en 1 a 2 si la reservás con una seña, según stock. Si hace falta
          revisión, confirmamos el diagnóstico inicial dentro de 24 horas hábiles. El presupuesto se confirma antes de intervenir el equipo y
          los cambios de piezas tienen garantía escrita de 90 días sobre el trabajo y el repuesto.
          Atendemos de lunes a viernes de 10:30 a 18:00, sin turno previo. Precios
          actualizados el {IPHONE_PRICES_UPDATED}.{screenNote ? ` ${screenNote}` : ""}
        </p>

        <AuthorByline updatedLabel={IPHONE_CONTENT_REVIEWED} className="mt-6" />

      </header>

      <section className="mt-16">
        <h2 className="tc-heading">
          ¿Cuánto sale reparar un {model.name}?
        </h2>
        <div className="mt-8 divide-y divide-tc-line rounded-[28px] bg-tc-silk text-tc-charcoal">
          {repairs.map((repair) => (
            <div key={repair.name} className="px-6 py-5">
              <div className="grid gap-2 md:grid-cols-[1.1fr_0.6fr_0.6fr]">
                <div>
                  <p className="font-semibold">{repair.name}</p>
                  <p className="mt-1 text-sm text-tc-graphite">{repair.detail}</p>
                </div>
                <p className="text-sm text-tc-graphite">{repair.time}</p>
                <p className="text-lg font-semibold">{repair.priceText}</p>
              </div>
              {repair.options.length > 0 && (
                <div className="mt-4 max-w-xl">
                  <IphonePaymentOptions options={repair.options} mutedClassName="text-tc-graphite" />
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-tc-graphite dark:text-tc-ash">
          {PRICE_REFERENCE_MESSAGE} Si el
          equipo tiene más de una falla, te lo decimos antes de avanzar. {IPHONE_PAYMENT_MESSAGE}
        </p>
      </section>

      {modelNotes ? (
        <section className="mt-16">
          <h2 className="tc-heading">
            Qué revisar antes de reparar un {model.name}
          </h2>
          <ul className="mt-6 divide-y divide-tc-smoke border-y border-tc-smoke">
            {modelNotes.notes.map((note) => (
              <li
                key={note}
                className="tc-body max-w-[75ch] py-5"
              >
                {note}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-tc-graphite dark:text-tc-ash">
            Las características de fábrica se pueden consultar en las{" "}
            <a href={modelNotes.specsUrl} className="font-semibold text-tc-link-ink dark:text-tc-link underline underline-offset-4">
              especificaciones del {model.name} publicadas por Apple
            </a>
            . No describen la calidad ni el stock del repuesto ofrecido. También podés leer{" "}
            <a href="https://support.apple.com/es-la/103256" className="font-semibold text-tc-link-ink dark:text-tc-link underline underline-offset-4">
              qué puede cambiar al reemplazar una pantalla
            </a>
            . Somos un servicio técnico independiente de Apple.
          </p>
        </section>
      ) : null}

      <section className="mt-16">
        <h2 className="tc-heading">
          ¿Qué pasa si el {model.name} no enciende o se mojó?
        </h2>
        <p className="mt-4 leading-relaxed text-tc-ash">
          Si se mojó, traelo apagado cuanto antes y no lo cargues. Si no prende, la
          revisión de placa sale de {PLACA_REVISION_RANGE}: se cobra aunque no se
          repare y se descuenta si se repara. El arreglo de placa lleva semanas; te pasamos
          precio y plazo por escrito antes de empezar. El canal oficial, en cambio, ante una falla de
          placa cotiza el reemplazo completo.
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link href="/reparaciones/recuperacion-celular-mojado-caba" className="font-semibold text-tc-link-ink dark:text-tc-link hover:underline">
            Celular mojado: qué revisamos y cuánto sale →
          </Link>
          <Link
            href="/guias/presupuesto-service-oficial-segunda-opinion"
            className="font-semibold text-tc-link-ink dark:text-tc-link hover:underline"
          >
            Segunda opinión al presupuesto del service oficial →
          </Link>
          <Link href="/lab" className="font-semibold text-tc-link-ink dark:text-tc-link hover:underline">
            Conocé el laboratorio →
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="tc-heading">Preguntas frecuentes sobre el {model.name}</h2>
        <div className="mt-6"><RepairFaqList items={faqs} /></div>
      </section>

      <nav aria-label={`Servicios para ${model.name}`} className="mt-8 flex flex-wrap gap-4">
        <Link href="/reparaciones/cambio-pantalla-caba" className="inline-flex min-h-11 items-center font-semibold text-tc-link-ink dark:text-tc-link hover:underline">
          Qué incluye el cambio de pantalla
        </Link>
        <Link href="/reparaciones/cambio-bateria-iphone-caba" className="inline-flex min-h-11 items-center font-semibold text-tc-link-ink dark:text-tc-link hover:underline">
          Cambio de batería de iPhone: precio por modelo
        </Link>
        <Link href="/reparaciones/cambio-camara-caba" className="inline-flex min-h-11 items-center font-semibold text-tc-link-ink dark:text-tc-link hover:underline">
          Cambio de cámara o vidrio del lente
        </Link>
        <Link href="/reparaciones/cambio-tapa-caba" className="inline-flex min-h-11 items-center font-semibold text-tc-link-ink dark:text-tc-link hover:underline">
          Cambio de tapa trasera
        </Link>
      </nav>

      <section className="mt-16">
        <h2 className="tc-heading">Otros modelos</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {IPHONE_MODELS_WITH_PAGE.filter((other) => other !== model.slug).map((other) => {
            const target = getIphoneModel(other);
            if (!target) return null;
            return (
              <Link
                key={other}
                href={`/reparaciones/iphone/${other}`}
                className="tc-btn tc-btn-ghost"
              >
                {target.name}
              </Link>
            );
          })}
          <Link
            href="/guias/reparacion-iphone-buenos-aires"
            className="tc-btn tc-btn-ghost"
          >
            Ver todos los iPhone
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
      <div id="opiniones" className="tc-section scroll-mt-24 !pt-0">
        <GoogleReviewsAPI />
      </div>

      <ClosingCta title={`Pedí el precio para tu ${model.name}`} text="Contanos qué le pasa y te confirmamos precio, repuesto y plazo antes de abrirlo.">
        <TrackedCtaLink href={`https://wa.me/5491151034595?text=${encodeURIComponent(`Hola Team Celular, quiero reparar mi ${model.name}. La falla es:`)}`} ctaName={`iphone_${model.slug}_bottom_whatsapp`} ctaLocation="iphone_model_bottom" ctaVariant="whatsapp" external className="tc-btn tc-btn-primary">
          Consultar por WhatsApp
        </TrackedCtaLink>
        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="iphone_model_bottom_budget" ctaLocation="iphone_model_bottom" ctaVariant="primary" className="tc-btn tc-btn-ghost">
          Pedir presupuesto
        </TrackedCtaLink>
      </ClosingCta>
    </>
  );
}
