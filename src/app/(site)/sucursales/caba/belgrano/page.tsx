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
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import { getGoogleReviews } from "@/lib/googleReviews";
import { BUSINESS_PROFILE, getBranch, whatsappUrl as buildWhatsappUrl } from "@/lib/businessProfile";
import BranchMap from "@/components/cards/BranchMap";
import RepairFaqList from "@/components/repairs/RepairFaqList";
import ClosingCta from "@/components/brand/ClosingCta";
import ReplyNotice from "@/components/cro/ReplyNotice";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import RepairPriceTable from "@/components/seo/RepairPriceTable";
import PriceDateJsonLd from "@/components/seo/PriceDateJsonLd";
import { POPULAR_REPAIR_PRICES, PRICES_UPDATED_LABEL } from "@/lib/repairPrices";

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const PAGE_URL = `${SITE_URL}/sucursales/caba/belgrano`;

const faqs = [
  {
    q: "¿Dónde está la sucursal Belgrano de Team Celular?",
    a: "Estamos en Amenábar 2032, Belgrano, CABA, cerca de la estación Juramento de la línea D y de los colectivos de Av. Cabildo. Atendemos sin turno de lunes a viernes de 10:30 a 18:00.",
  },
  {
    q: "¿Qué horario tiene la sucursal Belgrano?",
    a: "Atendemos de lunes a viernes de 10:30 a 18:00 hs.",
  },
  {
    q: "¿Puedo pedir presupuesto antes de ir a Belgrano?",
    a: "Sí. Mandanos por WhatsApp marca, modelo y qué le pasa, y te confirmamos precio y si hay repuesto antes de que vayas.",
  },
  {
    q: "¿Reparan iPhone en Belgrano?",
    a: "Sí. Cambiamos pantalla, batería y pin de carga de iPhone. Somos un servicio técnico independiente, no el oficial de Apple.",
  },
  {
    q: "¿Qué barrios quedan cerca de la sucursal Belgrano?",
    a: "Núñez, Colegiales, Las Cañitas y Palermo Hollywood. Si venís de Barrio Norte, Once o Palermo Chico, te queda más cerca la sucursal Recoleta, en Paraguay 2451.",
  },
  {
    q: "¿Dan garantía escrita en Belgrano?",
    a: WARRANTY_SCOPE_MESSAGE,
  },
];

const trustSignals = [
  {
    title: "Laboratorio físico en Belgrano",
    desc: "Pantalla, batería y carga se hacen acá mismo. Si el equipo necesita trabajo de placa, te lo decimos antes y te damos el plazo.",
    Icon: FaTools,
  },
  {
    title: "Cobertura en el presupuesto",
    desc: "Te informamos la cobertura en el presupuesto antes de reparar.",
    Icon: FaShieldAlt,
  },
  {
    title: "Seguimiento por WhatsApp",
    desc: "Te avisamos por WhatsApp cuando está listo o si aparece algo que no estaba en el presupuesto.",
    Icon: FaUserCheck,
  },
];

export const metadata: Metadata = {
  title: "Reparación de Celulares en Belgrano CABA | Team Celular",
  description:
    `Reparación de celulares en Amenábar 2032, Belgrano. Atención sin turno. ${WARRANTY_SUMMARY_MESSAGE}.`,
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
    title: "Reparación de Celulares en Belgrano CABA | Team Celular",
    description:
      `Reparación de celulares en Amenábar 2032, Belgrano. Atención sin turno. ${WARRANTY_SUMMARY_MESSAGE}.`,
    url: PAGE_URL,
    type: "website",
    locale: "es_AR",
    images: [
      {
        url: `${SITE_URL}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "Sucursal Belgrano Team Celular",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reparación de Celulares en Belgrano CABA | Team Celular",
    description:
      `Reparación de celulares en Amenábar 2032, Belgrano. Atención sin turno. ${WARRANTY_SUMMARY_MESSAGE}.`,
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

export default async function SucursalBelgranoPage() {
  const place = await getGoogleReviews("belgrano");
  const branch = getBranch("belgrano");
  const whatsappUrl = buildWhatsappUrl(branch.whatsappText, branch.whatsapp);
  // Belgrano has its own line; the schema already declares it, so it must be visible too.
  const branchPhoneHref = `tel:${branch.phone.replace(/[^+\d]/g, "")}`;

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
          { name: "Belgrano", url: PAGE_URL },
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
              Sucursal oficial Team Celular · Belgrano
            </p>
            <h1 className="tc-display">
              Reparación de celulares en Belgrano CABA
            </h1>
            <div className="flex flex-wrap gap-3">
              <TrackedCtaLink href={whatsappUrl} external target="_blank" directBranch ctaName="branch_belgrano_whatsapp" ctaLocation="branch_belgrano_hero" ctaVariant="whatsapp" className="tc-btn tc-btn-primary">
                WhatsApp de Belgrano
              </TrackedCtaLink>
              <a
                href={branchPhoneHref}
                className="tc-btn tc-btn-ghost"
              >
                Llamar al {branch.phone}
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
            <p className="max-w-[56ch] text-lg leading-relaxed text-tc-ash">Team Celular Belgrano es un servicio técnico de celulares independiente. Está en Amenábar 2032, cerca de la estación Juramento de la línea D. Atendemos sin turno de lunes a viernes de 10:30 a 18:00 y reparamos pantalla, batería, carga y placa de iPhone, Samsung, Motorola y Xiaomi. Te informamos el costo de revisión y detallamos el trabajo y su cobertura en el presupuesto.</p>
          </div>

          <aside className="md:col-span-2">
            <div className="rounded-[28px] bg-tc-charcoal p-6">
              <h2 className="tc-subheading">
                Datos de la sucursal
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-tc-silk">
                <li className="flex items-start gap-2">
                  <FaMapMarkerAlt className="mt-0.5 text-tc-link-ink dark:text-tc-link" />
                  Amenábar 2032, Belgrano, CABA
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
        <RepairPriceTable brand="celular" title="¿Cuánto sale el arreglo de un celular en Belgrano?" prices={POPULAR_REPAIR_PRICES} updatedLabel={PRICES_UPDATED_LABEL} />
      </section>

      <section className="mt-16">
        <h2 className="tc-heading">
          ¿Qué reparaciones hacemos en la sucursal Belgrano?
        </h2>
        <p className="mt-2 text-tc-graphite dark:text-tc-ash">
          Team Celular Belgrano, en Amenábar 2032, cubre las mismas reparaciones que el laboratorio central: desde pantallas rotas hasta fallas de placa con microscopio.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            "Cambio de pantalla y módulo display",
            "Cambio de batería y de cámara",
            "Reparación de pin de carga",
            "Microelectrónica y reparación de placa",
            "Recuperación por agua o humedad",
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
            Ver todos los servicios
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
            href="/sucursales"
            className="tc-link inline-flex min-h-11 items-center"
          >
            Ver todas las sucursales
          </Link>
          <Link
            href="/presupuesto-reparacion#solicitar-presupuesto"
            className="tc-link inline-flex min-h-11 items-center"
          >
            Pedir presupuesto
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="tc-heading">
          ¿Cómo llegar a la sucursal Belgrano?
        </h2>
        <p className="mt-3 text-tc-graphite dark:text-tc-ash">
          La estación de subte más cercana es Juramento, de la línea D, sobre Av. Cabildo. Desde ahí caminás hasta Amenábar 2032; también te dejan cerca los colectivos que van por Cabildo.
        </p>
        <p className="mt-3 text-tc-graphite dark:text-tc-ash">
          Si venís de Palermo, mirá{" "}
          <Link href="/zonas/palermo" className="tc-link underline underline-offset-4">qué sucursal te queda más cerca desde Palermo</Link>.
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
        <GoogleReviewsAPI branch="belgrano" />
      </section>

      <section className="mt-16">
        <h2 className="tc-heading">
          Preguntas frecuentes sobre la sucursal Belgrano
        </h2>
        <div className="mt-6"><RepairFaqList items={faqs.map(({ q, a }) => ({ question: q, answer: a }))} /></div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <PriceDateJsonLd url={PAGE_URL} name="Reparación de celulares en Belgrano CABA" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
      <ClosingCta title="Traelo a Belgrano con el precio sabido" text="Mandanos marca, modelo y falla antes de venir. Te confirmamos precio y plazo.">
        <TrackedCtaLink href={whatsappUrl} external target="_blank" directBranch ctaName="branch_belgrano_whatsapp" ctaLocation="branch_belgrano_bottom" ctaVariant="whatsapp" className="tc-btn tc-btn-primary">
          WhatsApp de Belgrano
        </TrackedCtaLink>
        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="branch_belgrano_bottom_budget" ctaLocation="branch_belgrano_bottom" ctaVariant="primary" className="tc-link inline-flex min-h-11 items-center text-[17px]">
          Pedir presupuesto
        </TrackedCtaLink>
      </ClosingCta>
    </>
  );
}
