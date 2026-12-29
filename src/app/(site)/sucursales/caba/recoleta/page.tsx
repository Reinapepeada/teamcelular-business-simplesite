import { WARRANTY_SCOPE_MESSAGE, WARRANTY_SUMMARY_MESSAGE } from "@/lib/copyStandards";
import type { Metadata } from "next";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaRegClock,
  FaShieldAlt,
  FaStar,
  FaTools,
  FaUserCheck,
} from "react-icons/fa";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { BUSINESS_PROFILE, getBranch, whatsappUrl as buildWhatsappUrl } from "@/lib/businessProfile";
import BranchMap from "@/components/cards/BranchMap";
import RepairFaqList from "@/components/repairs/RepairFaqList";
import ClosingCta from "@/components/brand/ClosingCta";
import ReplyNotice from "@/components/cro/ReplyNotice";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import { getGoogleReviews } from "@/lib/googleReviews";
import RepairPriceTable from "@/components/seo/RepairPriceTable";
import PriceDateJsonLd from "@/components/seo/PriceDateJsonLd";
import { POPULAR_REPAIR_PRICES, PRICES_UPDATED_LABEL } from "@/lib/repairPrices";
import { SAME_DAY_FAQ } from "@/lib/workshopStats";

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const PAGE_URL = `${SITE_URL}/sucursales/caba/recoleta`;

const faqs = [
  {
    q: "¿Dónde está la sucursal Recoleta?",
    a: "En Paraguay 2451, Recoleta, CABA, a unas cuadras de Santa Fe y Pueyrredón y de la estación Pueyrredón de la línea D. Atendemos sin turno de lunes a viernes de 10:30 a 18:00.",
  },
  {
    q: "¿Reparan iPhone en Recoleta?",
    a: "Sí. Cambiamos pantalla, batería y pin de carga, y acá también revisamos la placa si el iPhone no prende o se mojó. Somos un taller independiente, no el service oficial de Apple.",
  },
  { q: SAME_DAY_FAQ.question, a: SAME_DAY_FAQ.answer },
  {
    q: "¿Puedo pedir presupuesto por WhatsApp antes de ir?",
    a: "Sí. Mandanos marca, modelo y qué le pasa, y te respondemos en hasta 2 horas hábiles con precio y si hay repuesto.",
  },
  {
    q: "¿Atienden gente de otros barrios?",
    a: "Sí, de toda CABA. Esta sucursal queda cerca de Barrio Norte, Once, Balvanera y Palermo Chico. Si te queda mejor Belgrano, estamos en Amenábar 2032.",
  },
  {
    q: "¿Dan garantía escrita?",
    a: WARRANTY_SCOPE_MESSAGE,
  },
];

const trustSignals = [
  {
    title: "El laboratorio está acá",
    desc: "Es el laboratorio principal: acá se hacen la microsoldadura, la limpieza por líquido y las revisiones de placa.",
    Icon: FaTools,
  },
  {
    title: "Cobertura en el presupuesto",
    desc: "Te informamos la cobertura en el presupuesto antes de reparar.",
    Icon: FaShieldAlt,
  },
  {
    title: "Seguimiento directo",
    desc: "Te avisamos por WhatsApp cuando está listo o si aparece algo que no estaba en el presupuesto.",
    Icon: FaUserCheck,
  },
];

export const metadata: Metadata = {
  title: "Reparación de Celulares en Recoleta CABA | Team Celular",
  description:
    `Reparación de celulares en Paraguay 2451, Recoleta. Atención sin turno. ${WARRANTY_SUMMARY_MESSAGE}.`,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "es-AR": PAGE_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Reparación de Celulares en Recoleta CABA | Team Celular",
    description:
      `Reparación de celulares en Paraguay 2451, Recoleta. Atención sin turno. ${WARRANTY_SUMMARY_MESSAGE}.`,
    url: PAGE_URL,
    type: "website",
    locale: "es_AR",
    images: [
      {
        url: `${SITE_URL}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "Sucursal Recoleta Team Celular",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reparación de Celulares en Recoleta CABA | Team Celular",
    description:
      `Reparación de celulares en Paraguay 2451, Recoleta. Atención sin turno. ${WARRANTY_SUMMARY_MESSAGE}.`,
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

export default async function SucursalRecoletaPage() {
  const place = await getGoogleReviews("recoleta");
  const branch = getBranch("recoleta");
  const whatsappUrl = buildWhatsappUrl(branch.whatsappText, branch.whatsapp);

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${PAGE_URL}#localbusiness`,
    additionalType: ["https://schema.org/ElectronicsStore", "https://schema.org/ProfessionalService"],
    parentOrganization: { "@id": `${SITE_URL}#organization` },
    priceRange: "$$",
    name: branch.name,
    url: PAGE_URL,
    telephone: branch.phone,
    email: "teamcelular.arg@gmail.com",
    image: `${SITE_URL}/opengraph-image.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.street,
      addressLocality: branch.locality,
      addressRegion: branch.region,
      postalCode: branch.postalCode,
      addressCountry: branch.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: branch.latitude,
      longitude: branch.longitude,
    },
    hasMap: branch.mapUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:30",
        closes: "18:00",
      },
    ],
    areaServed: [
      { "@type": "AdministrativeArea", name: "Ciudad Autonoma de Buenos Aires" },
    ],
    // Ficha de GBP propia: ata esta pagina a su ficha (senal de entidad local).
    sameAs: [
      branch.mapUrl,
      "https://www.instagram.com/teamcelular.ar/",
      "https://www.facebook.com/TeamCelular/",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
    <section className="w-full max-w-6xl px-6 py-14 pb-28 md:px-8 md:pb-20">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Sucursales", url: `${SITE_URL}/sucursales` },
          { name: "Recoleta", url: PAGE_URL },
        ]}
      />

      <header className="relative overflow-hidden text-tc-paper py-6 md:py-10">
        <div
          aria-hidden
          className="hidden"
        />
        <div
          aria-hidden
          className="hidden"
        />
        <div className="relative z-10 grid gap-8 md:grid-cols-5">
          <div className="space-y-5 md:col-span-3">
            <p className="tc-eyebrow">
              Sucursal oficial Team Celular
            </p>
            <h1 className="tc-display">
              Reparación de celulares en Recoleta CABA
            </h1>
            <div className="flex flex-wrap gap-3">
              <TrackedCtaLink href={whatsappUrl} external target="_blank" directBranch ctaName="branch_recoleta_whatsapp" ctaLocation="branch_recoleta_hero" ctaVariant="whatsapp" className="tc-btn tc-btn-primary">
                WhatsApp de Recoleta
              </TrackedCtaLink>
              <a
                href="tel:+541151034595"
                className="tc-btn tc-btn-ghost"
              >
                Llamar ahora
              </a>
              <Link
                href="/presupuesto-reparacion#solicitar-presupuesto"
                className="tc-btn tc-btn-ghost"
              >
                Pedir presupuesto
              </Link>
            </div>
            <ReplyNotice />
            <p className="flex flex-wrap items-center gap-x-3 text-[15px] text-tc-silk">
              <span>{branch.street}, {branch.neighborhood} · {BUSINESS_PROFILE.hours.text}</span>
              <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="tc-link inline-flex min-h-11 items-center gap-2"><FaMapMarkerAlt aria-hidden /> Cómo llegar en Maps</a>
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-tc-ash">
              <li className="flex items-center gap-2"><FaShieldAlt aria-hidden className="text-tc-link" /> {WARRANTY_SUMMARY_MESSAGE}</li>
              {place && (
                <li className="flex items-center gap-2">
                  <FaStar aria-hidden className="text-tc-warning" /> {place.rating.toFixed(1).replace(".", ",")} en Google · {place.user_ratings_total} reseñas
                </li>
              )}
            </ul>
            <p className="max-w-[56ch] text-lg leading-relaxed text-tc-ash">Team Celular Recoleta es un servicio técnico de celulares independiente. Está en Paraguay 2451, a unas cuadras de Santa Fe y Pueyrredón y de la estación Pueyrredón de la línea D. Atendemos sin turno de lunes a viernes de 10:30 a 18:00 y reparamos pantalla, batería, carga y placa de iPhone, Samsung, Motorola y Xiaomi. Te informamos el costo de revisión y detallamos el trabajo y su cobertura en el presupuesto.</p>
          </div>

          <aside className="md:col-span-2">
            <div className="rounded-[28px] bg-tc-charcoal p-6">
              <h2 className="tc-subheading">
                Datos clave
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-tc-silk">
                <li className="flex items-start gap-2">
                  <FaMapMarkerAlt className="mt-0.5 text-tc-link-ink dark:text-tc-link" />
                  Paraguay 2451, Recoleta, CABA
                </li>
                <li className="flex items-start gap-2">
                  <FaRegClock className="mt-0.5 text-tc-link-ink dark:text-tc-link" />
                  Lunes a viernes, 10:30 a 18:00 hs
                </li>
                <li className="flex items-start gap-2">
                  <FaTools className="mt-0.5 text-tc-link-ink dark:text-tc-link" />
                  Pantalla, batería, carga, placa y notebook
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </header>

      <section className="mt-10 grid gap-6 md:grid-cols-3">
        {trustSignals.map((signal) => {
          const Icon = signal.Icon;
          return (
            <article
              key={signal.title}
              className="border-t border-tc-smoke pt-6"
            >
              <h2 className="tc-subheading flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-tc-action/15 text-tc-link-ink dark:text-tc-link">
                  <Icon className="text-sm" />
                </span>
                {signal.title}
              </h2>
              <p className="mt-3 text-tc-graphite dark:text-tc-ash">{signal.desc}</p>
            </article>
          );
        })}
      </section>

      <section className="mt-16">

        <RepairPriceTable brand="celular" title="¿Cuánto sale el arreglo de un celular en Recoleta?" prices={POPULAR_REPAIR_PRICES} updatedLabel={PRICES_UPDATED_LABEL} />

      </section>


      <section className="mt-16">
        <h2 className="tc-heading">
          Servicios destacados en esta sucursal
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            "Cambio de pantalla (módulo completo)",
            "Cambio de batería",
            "Reparación de pin de carga",
            "Microelectrónica y reparación de placa",
            "Reparación de tablets y notebooks",
            "Revisión técnica arancelada y presupuesto detallado",
          ].map((service) => (
            <div
              key={service}
              className="flex items-center gap-3 border-b border-tc-smoke py-4 text-[15px] text-tc-ash"
            >
              <FaTools aria-hidden className="shrink-0 text-tc-link" />{service}
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href="/reparaciones"
            className="tc-btn tc-btn-ghost"
          >
            Ver servicios
          </Link>
          <Link href="/reparaciones/cambio-pantalla-caba" className="tc-link inline-flex min-h-11 items-center">
            Cambio de pantalla: precios
          </Link>
          <Link href="/reparaciones/reparacion-notebook-caba" className="tc-link inline-flex min-h-11 items-center">
            Reparación de notebooks y MacBook
          </Link>
          <Link href="/reparaciones/reparacion-tablets-caba" className="tc-link inline-flex min-h-11 items-center">
            Reparación de tablets
          </Link>
          <Link href="/reparaciones/eliminar-virus-celular-caba" className="tc-link inline-flex min-h-11 items-center">
            Eliminar virus del celular
          </Link>
          <Link
            href="/sucursales/caba/belgrano"
            className="tc-link inline-flex min-h-11 items-center"
          >
            Ver sucursal Belgrano
          </Link>
          <Link
            href="/contacto"
            className="tc-link inline-flex min-h-11 items-center"
          >
            Ver mapa y contacto
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="tc-heading">
          Preguntas frecuentes
        </h2>
        <div className="mt-6"><RepairFaqList items={faqs.map(({ q, a }) => ({ question: q, answer: a }))} /></div>
      </section>

      <section className="mt-16">
        <h2 className="tc-heading">
          ¿Cómo llegar a la sucursal Recoleta?
        </h2>
        <p className="mt-3 text-tc-graphite dark:text-tc-ash">
          Paraguay 2451 queda a pocas cuadras de la estación Pueyrredón de la línea D (Av. Santa Fe y Pueyrredón). Bajás en
          Santa Fe y Pueyrredón y caminás por Pueyrredón hasta Paraguay.
        </p>
        <p className="mt-3 text-tc-graphite dark:text-tc-ash">
          Por la línea H también quedás a una cuadra: las estaciones Santa Fe y Córdoba están sobre
          Pueyrredón, una a cada lado de Paraguay. Desde Once son dos estaciones hasta Córdoba.
        </p>
        <p className="mt-3 text-tc-graphite dark:text-tc-ash">
          Si venís de otro barrio, tenés el recorrido detallado{" "}
          <Link href="/zonas/palermo" className="tc-link underline underline-offset-4">desde Palermo</Link>{" "}
          y{" "}
          <Link href="/zonas/balvanera" className="tc-link underline underline-offset-4">desde Balvanera y Once</Link>.
        </p>
        <p className="mt-3 text-sm text-tc-graphite dark:text-tc-ash">
          Si tenés dudas sobre cómo llegar, escribinos por WhatsApp y te mandamos el punto exacto.
        </p>
        <BranchMap
          address={`${branch.street}, ${branch.neighborhood}, CABA`}
          name={branch.shortName}
          className="mt-6"
        />
      </section>

      <section className="mt-16">
        <GoogleReviewsAPI />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <PriceDateJsonLd url={PAGE_URL} name="Reparación de celulares en Recoleta CABA" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
      <ClosingCta title="Traelo a Recoleta con el precio sabido" text="Mandanos marca, modelo y falla antes de venir. Te confirmamos precio y plazo.">
        <TrackedCtaLink href={whatsappUrl} external target="_blank" directBranch ctaName="branch_recoleta_whatsapp" ctaLocation="branch_recoleta_bottom" ctaVariant="whatsapp" className="tc-btn tc-btn-primary">
          WhatsApp de Recoleta
        </TrackedCtaLink>
        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="branch_recoleta_bottom_budget" ctaLocation="branch_recoleta_bottom" ctaVariant="primary" className="tc-link inline-flex min-h-11 items-center text-[17px]">
          Pedir presupuesto
        </TrackedCtaLink>
      </ClosingCta>
    </>
  );
}
