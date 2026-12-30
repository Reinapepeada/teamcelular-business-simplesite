import { INSTALLMENTS_MESSAGE } from "@/lib/copyStandards";
import RepairWorkNotes from "@/components/repairs/RepairWorkNotes";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { BsCheckCircleFill, BsWhatsapp } from "react-icons/bs";
import {
  FaMapMarkerAlt,
  FaShieldAlt,
  FaStopwatch,
  FaUserCog,
} from "react-icons/fa";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import PriceDateJsonLd from "@/components/seo/PriceDateJsonLd";
import ClosingCta from "@/components/brand/ClosingCta";
import HeroReviews from "@/components/banners/HeroReviews";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { PRICES_UPDATED_LABEL } from "@/lib/repairPrices";
import { IPHONE_PAYMENT_MESSAGE, IPHONE_PRICES_UPDATED } from "./iphone/iphoneModels";
import { PRICE_REFERENCE_MESSAGE } from "@/lib/copyStandards";
import { BUSINESS_PROFILE, TECHNICAL_AUTHOR, TECHNICAL_AUTHOR_PATH } from "@/lib/businessProfile";
import RepairBrandLinks from "@/components/repairs/RepairBrandLinks";
import ScreenQuoteDetails from "@/components/repairs/ScreenQuoteDetails";

const SITE_URL = getSiteUrl();

type ServiceImage = { src: string; alt?: string; caption?: string };

const SERVICE_IMAGES: Record<string, ServiceImage> = {
  "cambio-bateria-caba": {
    src: "/images/taller/pixel-6-pro-cambio-bateria.webp",
    alt: "Google Pixel 6 Pro abierto en la mesa del taller, con la pantalla levantada y la batería retirada",
    caption: "Cambio de batería de un Google Pixel 6 Pro en Team Celular.",
  },
  "cambio-pantalla-caba": { src: "/images/landings/pantalla-concepto-20261023.webp" },
  "cambio-pin-carga-caba": {
    src: "/images/guias/fpc/placa-carga-flex.webp",
    alt: "Placa inferior de un celular abierto junto a dos extremos de flex",
    caption: "La placa de carga y sus conexiones, fotografiadas en nuestro taller.",
  },
  "reparacion-placa-caba": {
    src: "/images/guias/fallas/placa.webp",
    alt: "Técnico de Team Celular inspeccionando una placa bajo el microscopio",
    caption: "Inspección de una placa en el laboratorio de Team Celular.",
  },
  "cambio-flex-caba": {
    src: "/images/guias/fpc/extremo-flex.webp",
    alt: "Extremo de un flex de celular con las pistas que llegan al conector",
    caption: "Detalle del conector de un flex en la mesa de trabajo.",
  },
  "reparacion-notebook-caba": { src: "/images/dispositivoshdpro.webp" },
  "reparacion-tablets-caba": { src: "/images/dispositivoshdpro.webp" },
};

const WORKFLOW = [
  {
    title: "La falla que encontramos",
    desc: "Lo probamos con vos adelante y buscamos de dónde viene la falla.",
  },
  {
    title: "Precio, plazo y repuesto",
    desc: "Precio, plazo y tipo de repuesto antes de tocar nada. Si no te cierra, te lo llevás y pagás solo la revisión.",
  },
  {
    title: "El trabajo que aprobaste",
    desc: "Con repuesto en stock, la pantalla suele llevar de 2 a 4 horas y la batería de 1 a 2 si la reservás con una seña. Si aparece otro daño al abrirlo, te avisamos antes de seguir.",
  },
  {
    title: "Prueba y comprobante",
    desc: "Lo revisás con nosotros antes de irte y te llevás el comprobante del trabajo. Cualquier cosa, nos escribís al mismo WhatsApp.",
  },
];

type RelatedGuide = {
  href: string;
  title: string;
  description: string;
};

/** Servicios que nombran a quien lidera el equipo técnico. */
const TECH_LEAD_PAGES = new Set(["reparacion-placa-caba", "cambio-pantalla-caba", "cambio-bateria-caba", "cambio-pin-carga-caba"]);

const DEFAULT_RELATED_GUIDES: RelatedGuide[] = [
  {
    href: "/guias/reparacion-pantalla-celular",
    title: "Guía de pantalla",
    description: "Precios por marca y qué cambia entre original, OLED e InCell.",
  },
  {
    href: "/guias/cambio-bateria-celular",
    title: "Guía de batería",
    description: "Cómo saber si la batería está gastada y cuánto sale cambiarla.",
  },
  {
    href: "/guias/presupuesto-service-oficial-segunda-opinion",
    title: "Segunda opinión",
    description: "Qué comparar si el service oficial te pasó un presupuesto alto.",
  },
];

const SERVICE_RELATED_GUIDES: Record<string, RelatedGuide[]> = {
  "cambio-pantalla-caba": [
    {
      href: "/guias/reparacion-pantalla-celular",
      title: "Guía de pantalla",
      description: "Precios por marca y qué cambia entre original, OLED e InCell.",
    },
    {
      href: "/guias/pantalla-con-lineas-causas-reparacion",
      title: "Pantalla con líneas",
      description: "Cómo saber si las líneas o manchas vienen del display, del flex o de la placa.",
    },
    {
      href: "/guias/reparacion-samsung-buenos-aires",
      title: "Guía Samsung",
      description: "Precio de pantalla por modelo de Galaxy.",
    },
  ],
  "cambio-bateria-caba": [
    {
      href: "/guias/cambio-bateria-celular",
      title: "Guía de batería",
      description: "Cómo saber si la batería está gastada antes de cambiarla.",
    },
    {
      href: "/guias/mantenimiento-preventivo-celulares",
      title: "Guía de mantenimiento",
      description: "Cada cuánto revisar la batería y qué podés hacer vos.",
    },
    {
      href: "/guias/reparacion-xiaomi-buenos-aires",
      title: "Guía Xiaomi",
      description: "Precio de batería por modelo de Xiaomi, Redmi y POCO.",
    },
  ],
  "cambio-pin-carga-caba": [
    {
      href: "/guias/pin-de-carga-suelto-solucion",
      title: "Pin de carga dañado: cómo saberlo y qué evitar",
      description: "Cómo reconocer el problema y qué evitar para no agravar el daño.",
    },
    {
      href: "/guias/reparacion-samsung-buenos-aires",
      title: "Guía Samsung",
      description: "Precio del pin de carga por modelo de Galaxy.",
    },
    {
      href: "/guias/reparacion-xiaomi-buenos-aires",
      title: "Guía Xiaomi",
      description: "Qué revisamos si un Xiaomi, Redmi o POCO no carga.",
    },
  ],
  "reparacion-placa-caba": [
    {
      href: "/guias/celular-mojado-que-hacer",
      title: "Guía de celular mojado",
      description: "Qué hacer en la primera hora para que la placa tenga chances.",
    },
    {
      href: "/guias/presupuesto-service-oficial-segunda-opinion",
      title: "Segunda opinión",
      description: "Si el service oficial te dijo que hay que cambiar la placa entera.",
    },
    {
      href: "/guias/fallas-flex-interconexion-conectores-fpc",
      title: "Flex y conectores FPC",
      description: "Cómo distinguir una falla del flex entre placas de un conector dañado, con fotos del laboratorio.",
    },
  ],
  "cambio-flex-caba": [
    {
      href: "/guias/reparacion-pantalla-celular",
      title: "Guía de pantalla",
      description: "Cuándo una falla de display puede estar ligada a flex o conectores.",
    },
    {
      href: "/guias/reparacion-iphone-buenos-aires",
      title: "Guía iPhone",
      description: "Qué revisamos en un iPhone según la falla.",
    },
    {
      href: "/guias/fallas-flex-interconexion-conectores-fpc",
      title: "Flex y conectores FPC",
      description: "Qué diferencia un flex dañado de un conector dañado y qué se comprueba antes de reparar.",
    },
  ],
  "cambio-tapa-caba": [
    {
      href: "/guias/reparacion-pantalla-celular",
      title: "Guía de pantalla",
      description: "Si el golpe también rompió el frente: precios de pantalla por marca.",
    },
    {
      href: "/reparaciones/cambio-bateria-caba",
      title: "Cambio de batería",
      description: "Si la tapa se levantó sola, puede ser la batería hinchada. Precios por marca.",
    },
    {
      href: "/guias/reparacion-iphone-buenos-aires",
      title: "Guía iPhone",
      description: "Precio de pantalla y batería de cada iPhone.",
    },
  ],
  "cambio-camara-caba": [
    {
      href: "/guias/reparacion-iphone-buenos-aires",
      title: "Guía iPhone",
      description: "Qué revisamos si un iPhone saca fotos borrosas o la cámara vibra.",
    },
    {
      href: "/guias/reparacion-samsung-buenos-aires",
      title: "Guía Samsung",
      description: "Qué revisamos en un Galaxy y precios por modelo.",
    },
    {
      href: "/guias/reparacion-xiaomi-buenos-aires",
      title: "Guía Xiaomi",
      description: "Qué revisamos en Xiaomi, Redmi y POCO y precios por modelo.",
    },
  ],
  "reparacion-audio-celular-caba": [
    {
      href: "/guias/pin-de-carga-suelto-solucion",
      title: "Guía de pin de carga",
      description: "Si además carga mal o hay que mover el cable.",
    },
    {
      href: "/guias/mantenimiento-preventivo-celulares",
      title: "Guía de mantenimiento",
      description: "Qué incluye la limpieza interna y cada cuánto conviene.",
    },
    {
      href: "/guias/celular-mojado-que-hacer",
      title: "Guía de celular mojado",
      description: "Qué hacer si el audio falla después de mojarse.",
    },
  ],
  "reparacion-tablets-caba": [
    {
      href: "/reparaciones/reparacion-notebook-caba",
      title: "Reparación de notebooks",
      description: "Limpieza, disco SSD, Windows, bisagras y placa en notebooks y MacBook.",
    },
    {
      href: "/reparaciones/reparacion-placa-caba",
      title: "Reparación de placa",
      description: "Cómo trabajamos la revisión cuando el equipo no enciende.",
    },
    {
      href: "/presupuesto-reparacion",
      title: "Revisión y presupuesto",
      description: "Qué incluye la revisión y cómo te pasamos el precio antes de reparar.",
    },
  ],
  "reparacion-notebook-caba": [
    {
      href: "/reparaciones/reparacion-placa-caba",
      title: "Reparación de placa",
      description: "Cómo trabajamos la microsoldadura cuando el equipo no enciende.",
    },
    {
      href: "/guias/soporte-empresas-servicio-tecnico",
      title: "Soporte para empresas",
      description: "Mantenimiento y reparación de equipos de oficina con orden por escrito.",
    },
    {
      href: "/presupuesto-reparacion",
      title: "Revisión y presupuesto",
      description: "Qué incluye la revisión y cómo te pasamos el precio antes de reparar.",
    },
  ],
  "recuperacion-celular-mojado-caba": [
    {
      href: "/guias/celular-mojado-que-hacer",
      title: "Guía de celular mojado",
      description: "Apagalo y no lo cargues: los primeros pasos, en orden.",
    },
    {
      href: "/guias/pin-de-carga-suelto-solucion",
      title: "Guía de pin de carga",
      description: "Cuando el líquido deja sulfato en el puerto y carga a medias.",
    },
    {
      href: "/guias/face-id-touch-id-no-funciona",
      title: "Guía de sensores",
      description: "Si después de mojarse no anda Face ID o la huella.",
    },
  ],
};

export interface ServiceHighlight {
  title: string;
  desc: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceLandingConfig {
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  socialTitle: string;
  socialDescription: string;
  keywords: string[];
  intro: string;
  budgetCtaLabel?: string;
  quoteHint?: string;
  priceNote?: string;
  whatsappText: string;
  breadcrumbLabel: string;
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  closingDescription?: string;
  highlights: ServiceHighlight[];
  brandsText: string;
  /** Precios cortos para el hero (una fila por caso). Mejor que meterlos en el parrafo. */
  prices?: { label: string; value: string }[];
  /** Piso del servicio según la fuente de precios: es el "desde" que ya se muestra y va al Offer. */
  priceFrom?: number;
  /** Rango de un cargo concreto (la revisión), no el precio del arreglo. */
  offerRange?: { name: string; from: number; to: number };
  /** Reemplaza las dos ultimas lineas de "¿Dónde reparamos?" cuando la garantia o el plazo general no aplican. */
  asideNotes?: [string, string];
  /** Reglas que el cliente tiene que leer antes de dejar el equipo. */
  conditions?: ServiceHighlight[];
  /** Pasos propios cuando el recorrido no es el de una reparacion en el dia. */
  workflow?: ServiceHighlight[];
  faqs: ServiceFaq[];
}

export function buildServiceMetadata(config: ServiceLandingConfig): Metadata {
  return buildWebsiteMetadata({
    path: `/reparaciones/${config.slug}`,
    title: config.metaTitle,
    description: config.metaDescription,
    keywords: config.keywords,
    robots: {
      index: true,
      follow: true,
    },
    languages: {
      "es-AR": `/reparaciones/${config.slug}`,
    },
    openGraphTitle: config.socialTitle,
    openGraphDescription: config.socialDescription,
    openGraphImageAlt: `${config.serviceName} - Team Celular`,
    twitterTitle: config.socialTitle,
    twitterDescription: config.socialDescription,
  });
}

export default function ServiceLandingPage({
  config,
  children,
  brands,
}: {
  config: ServiceLandingConfig;
  children?: ReactNode;
  /** Reemplaza los accesos a guías de marcas de celulares. */
  brands?: ReactNode;
}) {
  const serviceUrl = `${SITE_URL}/reparaciones/${config.slug}`;
  const whatsappUrl = `https://wa.me/5491151034595?text=${encodeURIComponent(
    config.whatsappText
  )}`;
  const image = SERVICE_IMAGES[config.slug];
  // La ilustración de pantalla aparece después de los precios en móvil; en escritorio sí es LCP.
  const desktopScreenImage = image && config.slug === "cambio-pantalla-caba"
    ? getImageProps({ src: image.src, alt: "", fill: true, quality: 82, sizes: "(max-width: 1024px) 100vw, 660px" }).props
    : null;
  const relatedGuides = SERVICE_RELATED_GUIDES[config.slug] ?? DEFAULT_RELATED_GUIDES;
  const workNotes = (config.workflow ?? WORKFLOW).map(({ title, desc }) => ({ title, description: desc }));
  const [warrantyNote, timeNote] = config.asideNotes ?? [
    "Cobertura informada en el presupuesto.",
    "Confirmamos precio y plazo según modelo, falla y disponibilidad de repuesto.",
  ];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: config.serviceName,
    serviceType: config.serviceType,
    description: config.serviceDescription,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Ciudad Autonoma de Buenos Aires (CABA)",
    },
    provider: { "@id": `${SITE_URL}#organization` },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/presupuesto-reparacion`,
      // Sin precio publicado no se declara moneda.
      ...(config.priceFrom || config.offerRange ? { priceCurrency: "ARS" } : {}),
      availability: "https://schema.org/InStock",
      ...(config.priceFrom
        ? { priceSpecification: { "@type": "PriceSpecification", priceCurrency: "ARS", minPrice: config.priceFrom } }
        : {}),
      ...(config.offerRange
        ? {
          itemOffered: { "@type": "Service", name: config.offerRange.name },
          priceSpecification: { "@type": "PriceSpecification", priceCurrency: "ARS", minPrice: config.offerRange.from, maxPrice: config.offerRange.to },
        }
        : {}),
    },
  };

  return (
    <div className="w-full bg-tc-canvas pb-28 text-tc-silk md:pb-20">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Reparaciones", url: `${SITE_URL}/reparaciones` },
          { name: config.breadcrumbLabel, url: serviceUrl },
        ]}
      />

      <header className="tc-intro mx-auto max-w-[1200px] px-4 pt-12 text-center sm:px-6 sm:pt-16">
        <h1 className="tc-display mx-auto mt-3 max-w-4xl !text-[clamp(2rem,5vw,3.5rem)]">{config.h1}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-[17px] leading-relaxed text-tc-ash sm:text-[19px]">
          {config.intro}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
          <TrackedCtaLink
            href={whatsappUrl}
            ctaName="service_hero_whatsapp"
            ctaLocation={`service_hero_${config.slug}`}
            ctaVariant="whatsapp"
            external
            target="_blank"
            className="tc-btn tc-btn-primary"
          >
            <BsWhatsapp aria-hidden /> Consultar por WhatsApp
          </TrackedCtaLink>
          <TrackedCtaLink
            href="/presupuesto-reparacion#solicitar-presupuesto"
            ctaName="service_hero_budget"
            ctaLocation={`service_hero_${config.slug}`}
            ctaVariant="primary"
            className="tc-btn tc-btn-ghost"
          >
            {config.budgetCtaLabel ?? "Pedir presupuesto"}
          </TrackedCtaLink>
        </div>
        <div className="flex justify-center"><HeroReviews /></div>
        {config.quoteHint && <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-6 text-tc-ash">{config.quoteHint}</p>}
        <p className="mt-4 text-[14px] text-tc-ash">
          Recoleta y Belgrano · Sin turno · Lun–Vie 10:30–18:00
        </p>
      </header>

      <div className={`mx-auto mt-8 grid max-w-[1200px] gap-5 px-4 sm:px-6 ${image ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}>
        {desktopScreenImage && <link
          rel="preload"
          as="image"
          imageSrcSet={desktopScreenImage.srcSet}
          imageSizes={desktopScreenImage.sizes}
          media="(min-width: 1024px)"
        />}
        {image && <figure className="relative order-2 aspect-[4/3] overflow-hidden rounded-[28px] lg:order-none lg:aspect-auto lg:min-h-[24rem]">
          <Image
            src={image.src}
            alt={image.alt ?? `Imagen ilustrativa del componente: ${config.serviceName}`}
            fill
            priority={!desktopScreenImage}
            quality={82}
            sizes="(max-width: 1024px) 100vw, 660px"
            className={image.caption ? "object-cover" : "bg-tc-canvas object-contain pb-12"}
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-tc-canvas/90 px-5 py-3 text-xs leading-5 text-tc-ash">{image.caption ?? "Imagen ilustrativa del componente. La reparación depende del modelo y el diagnóstico."}</figcaption>
        </figure>}
        <div className={`order-1 grid min-w-0 gap-5 lg:order-none ${!image && config.prices?.length ? "lg:grid-cols-2" : ""}`}>
          {config.prices?.length ? (
            <div className="rounded-[28px] bg-tc-silk px-7 py-3 text-tc-charcoal">
              {config.priceNote && <h2 className="pt-3 text-xl font-semibold">Precio y revisión técnica</h2>}
              <dl>
              {config.prices.map((row) => (
                <div key={row.label} className="grid gap-1 border-b border-tc-line py-4 last:border-0 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
                  <dt className="text-[15px] text-tc-graphite">{row.label}</dt>
                  <dd className="text-[19px] font-semibold tabular-nums">{row.value}</dd>
                </div>
              ))}
              </dl>
              {config.priceNote && <p className="pb-3 text-[15px] leading-6 text-tc-graphite">{config.priceNote}{!config.priceNote.includes("cuotas") && ` ${INSTALLMENTS_MESSAGE}`}</p>}
              {config.slug === "cambio-bateria-caba" && <p className="pb-4 text-sm leading-6 text-tc-graphite">{PRICE_REFERENCE_MESSAGE}</p>}
              {config.slug === "cambio-pantalla-caba" && <div className="pb-4"><p className="text-sm leading-6 text-tc-graphite">{PRICE_REFERENCE_MESSAGE} iPhone: {IPHONE_PRICES_UPDATED}; Samsung y Motorola: {PRICES_UPDATED_LABEL}. {IPHONE_PAYMENT_MESSAGE}</p><p className="mt-3 text-sm leading-6 text-tc-graphite">Revisión técnica arancelada: {BUSINESS_PROFILE.reviewCost}. Confirmamos el valor antes de ingresar el equipo.</p><ScreenQuoteDetails light /></div>}
            </div>
          ) : null}
          <aside className="tc-card flex-1">
            <h2 className="text-[12px] uppercase tracking-[0.08em] text-tc-ash">
              ¿Dónde reparamos?
            </h2>
            <ul className="mt-4 space-y-4 text-[15px] leading-6 text-tc-silk">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-tc-link" aria-hidden />
                Dos talleres en CABA: Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032).
              </li>
              <li className="flex items-start gap-3">
                <FaShieldAlt className="mt-1 shrink-0 text-tc-link" aria-hidden />
                {warrantyNote}
              </li>
              <li className="flex items-start gap-3">
                <FaStopwatch className="mt-1 shrink-0 text-tc-link" aria-hidden />
                {timeNote}
              </li>
              {TECH_LEAD_PAGES.has(config.slug) && (
                <li className="flex items-start gap-3">
                  <FaUserCog className="mt-1 shrink-0 text-tc-link" aria-hidden />
                  <span>
                    Nuestro equipo de técnicos está liderado por{" "}
                    <a href={TECHNICAL_AUTHOR_PATH} rel="author" className="tc-link underline underline-offset-4">{TECHNICAL_AUTHOR.name}</a>
                    , {TECHNICAL_AUTHOR.jobTitle.toLowerCase()}.
                  </span>
                </li>
              )}
            </ul>
          </aside>
        </div>
      </div>

      <section className="tc-section">
        <h2 className="sr-only">Detalle del servicio</h2>
        <ul className="divide-y divide-tc-smoke">
          {config.highlights.map((item) => (
            <li key={item.title}>
              <details className="group py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-4 rounded-lg text-[19px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-link [&::-webkit-details-marker]:hidden"><BsCheckCircleFill aria-hidden className="shrink-0 text-tc-link" /><h3>{item.title}</h3><span aria-hidden className="ml-auto text-2xl text-tc-ash group-open:rotate-45">+</span></summary>
                <p className="mt-3 max-w-[65ch] pl-9 text-[16px] leading-relaxed text-tc-ash">{item.desc}</p>
              </details>
            </li>
          ))}
        </ul>
      </section>

      {config.conditions?.length ? (
        <section className="tc-section !pt-0">
          <div className="tc-reveal grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="tc-heading">Antes de dejarlo, leé esto</h2>
            <ul className="divide-y divide-tc-smoke rounded-[28px] bg-tc-charcoal px-7">
              {config.conditions.map((item) => (
                <li key={item.title} className="flex gap-4 py-6">
                  <BsCheckCircleFill className="mt-1 shrink-0 text-tc-link" aria-hidden />
                  <div>
                    <h3 className="text-[19px] font-semibold leading-tight">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-6 text-tc-ash">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="w-full bg-tc-silk text-tc-charcoal">
        <div className="tc-section">
          <details className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-action [&::-webkit-details-marker]:hidden">
          <h2 className="tc-heading max-w-3xl !text-tc-charcoal">
            ¿Qué pasa con tu equipo desde que lo dejás?
          </h2>
          <span aria-hidden className="text-3xl group-open:rotate-45">+</span>
          </summary>
          <div className="mt-6"><RepairWorkNotes notes={workNotes} light /></div>
          </details>
        </div>
      </section>

      {children}

      <section className="tc-section">
        <div className="mb-8">{brands ?? <RepairBrandLinks />}</div>
        <div className="tc-reveal grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-baseline">
          <h2 className="tc-heading">¿Qué marcas reparan?</h2>
          <p className="text-[19px] leading-[1.42] text-tc-ash sm:text-[21px]">{config.brandsText}</p>
        </div>
      </section>

      <section className="tc-section !pt-0">
        <h2 className="tc-heading tc-reveal">Guías recomendadas para este servicio</h2>
        <div className="tc-stagger mt-10 grid gap-5 md:grid-cols-3">
          {relatedGuides.map((guide) => (
            <TrackedCtaLink
              key={guide.href}
              href={guide.href}
              ctaName={`service_related_guide_${config.slug}`}
              ctaLocation={`service_related_guides_${config.slug}`}
              ctaVariant="secondary"
              className="group block border-t border-tc-smoke pt-6"
            >
              <span className="tc-subheading block transition-colors group-hover:text-tc-link">{guide.title}</span>
              <span className="tc-body mt-3 block">{guide.description}</span>
              <span className="tc-link mt-5 block text-[17px]">Leer guía ›</span>
            </TrackedCtaLink>
          ))}
        </div>
      </section>

      <section className="tc-section !pt-0">
        <h2 className="tc-heading tc-reveal">Preguntas frecuentes</h2>
        <div className="mt-10 divide-y divide-tc-smoke border-y border-tc-smoke">
          {config.faqs.map((faq) => (
            <details key={faq.q} className="group py-6">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-[19px] font-semibold sm:text-[21px]">
                {faq.q}
                <span className="text-2xl font-light text-tc-ash transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="tc-body mt-3 max-w-3xl">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div id="opiniones" className="tc-section scroll-mt-24 !pt-0">
        <GoogleReviewsAPI />
      </div>

      <ClosingCta title="¿Querés que lo revisemos?" text={config.closingDescription ?? "Mandanos marca, modelo y falla por WhatsApp y te pasamos precio y plazo."}>
          <TrackedCtaLink
            href={whatsappUrl}
            ctaName="service_bottom_whatsapp"
            ctaLocation={`service_bottom_${config.slug}`}
            ctaVariant="whatsapp"
            external
            target="_blank"
            className="tc-btn tc-btn-primary"
          >
            Iniciar por WhatsApp
          </TrackedCtaLink>
          <TrackedCtaLink
            href="/presupuesto-reparacion#solicitar-presupuesto"
            ctaName="service_bottom_form"
            ctaLocation={`service_bottom_${config.slug}`}
            ctaVariant="secondary"
            className="tc-link inline-flex min-h-11 items-center text-[17px]"
          >
            Completar formulario ›
          </TrackedCtaLink>
      </ClosingCta>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {config.slug === "cambio-pantalla-caba" && <PriceDateJsonLd url={serviceUrl} name={config.h1} />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: config.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
    </div>
  );
}
