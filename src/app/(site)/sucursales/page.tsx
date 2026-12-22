import type { Metadata } from "next";
import Link from "next/link";
import { FaMapMarkedAlt, FaPhoneAlt } from "react-icons/fa";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { getBranch, whatsappUrl as buildWhatsappUrl } from "@/lib/businessProfile";
import BranchMap from "@/components/cards/BranchMap";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import ClosingCta from "@/components/brand/ClosingCta";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import RepairPriceTable from "@/components/seo/RepairPriceTable";
import { faqPageJsonLd, serializeJsonLd } from "@/lib/jsonLd";
import { POPULAR_REPAIR_PRICES, PRICES_UPDATED_LABEL } from "@/lib/repairPrices";
import { SAME_DAY_FAQ } from "@/lib/workshopStats";

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const PAGE_URL = `${SITE_URL}/sucursales`;

export const metadata: Metadata = {
  title: "Sucursales Team Celular en CABA | Recoleta y Belgrano",
  description:
    "Sucursales Team Celular en CABA: Paraguay 2451, Recoleta, y Amenábar 2032, Belgrano. Lunes a viernes de 10:30 a 18:00, sin turno.",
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
    title: "Sucursales Team Celular en CABA",
    description:
      "Ubicaciones oficiales de Team Celular para diagnostico y reparacion.",
    url: PAGE_URL,
    type: "website",
    locale: "es_AR",
    images: [
      {
        url: `${SITE_URL}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "Sucursales Team Celular",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sucursales Team Celular en CABA",
    description: "Ubicaciones oficiales para reparacion y soporte tecnico.",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
};

// Search Console, 28 días al 20/12/2026: 1.873 impresiones y 5 clics. La búsqueda principal es
// "servicio técnico celulares cerca de mí", que la página no respondía en ningún lado.
const FAQS = [
  {
    question: "¿Dónde hay un servicio técnico de celulares cerca de mí en CABA?",
    answer:
      "Team Celular tiene dos locales de reparación de celulares en CABA. Si estás en Recoleta, Balvanera, Once, Barrio Norte o Palermo Chico, te queda más cerca Paraguay 2451. Si estás en Belgrano, Núñez, Colegiales, Las Cañitas o Palermo Hollywood, andá a Amenábar 2032.",
  },
  SAME_DAY_FAQ,
  {
    question: "¿Qué marcas arreglan?",
    answer:
      "iPhone, Samsung, Motorola, Xiaomi, Google Pixel y otras marcas. Somos un servicio técnico independiente, no un service oficial. Mandanos el modelo por WhatsApp y te decimos si hay repuesto antes de que vengas.",
  },
];

export default function SucursalesPage() {
  const recoleta = getBranch("recoleta");
  const belgrano = getBranch("belgrano");
  const whatsappUrl = buildWhatsappUrl(
    "Hola Team Celular, quiero coordinar atencion en sucursal.",
  );

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${PAGE_URL}#collection`,
    name: "Sucursales Team Celular",
    url: PAGE_URL,
    hasPart: [
      {
        "@type": "WebPage",
        name: "Sucursal Recoleta",
        url: `${SITE_URL}/sucursales/caba/recoleta`,
      },
      {
        "@type": "WebPage",
        name: "Sucursal Belgrano",
        url: `${SITE_URL}/sucursales/caba/belgrano`,
      },
    ],
  };

  return (
    <>
    <section className="w-full max-w-6xl px-6 py-14 pb-28 md:px-8 md:pb-20">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Sucursales", url: PAGE_URL },
        ]}
      />

      <header className="relative overflow-hidden text-tc-paper py-6 md:py-10">
        <div
          aria-hidden
          className="hidden"
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="inline-flex rounded-full border border-tc-paper/35 bg-tc-paper/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-tc-silk">
            Presencia local real
          </p>
          <h1 className="tc-display mt-4">
            Sucursales Team Celular en CABA
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-tc-ash">
            Team Celular tiene dos sucursales en CABA: Paraguay 2451 en Recoleta y
            Amenábar 2032 en Belgrano. Precio y cobertura en el presupuesto. Atención de lunes a viernes 10:30–18:00.
          </p>
          {/* CRO 2026-12: 0 leads en 17 sesiones orgánicas; el WhatsApp de cada sede estaba debajo y sin medir. */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TrackedCtaLink href={buildWhatsappUrl(recoleta.whatsappText, recoleta.whatsapp)} external target="_blank" directBranch ctaName="branches_recoleta_whatsapp" ctaLocation="branches_hero" ctaVariant="whatsapp" className="tc-btn tc-btn-primary">
              WhatsApp de Recoleta
            </TrackedCtaLink>
            <TrackedCtaLink href={buildWhatsappUrl(belgrano.whatsappText, belgrano.whatsapp)} external target="_blank" directBranch ctaName="branches_belgrano_whatsapp" ctaLocation="branches_hero" ctaVariant="whatsapp" className="tc-btn tc-btn-primary">
              WhatsApp de Belgrano
            </TrackedCtaLink>
            <Link
              href="/contacto"
              className="tc-btn tc-btn-ghost"
            >
              Ver mapa y contacto
            </Link>
          </div>
        </div>
      </header>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <article className="bg-tc-charcoal rounded-[28px] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tc-link-ink dark:text-tc-link">
            Sucursal 1
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-tc-charcoal dark:text-tc-silk">
            Recoleta (CABA)
          </h2>
          <p className="mt-1 text-sm text-tc-graphite dark:text-tc-ash">
            Paraguay 2451 · Lun–Vie 10:30–18:00
          </p>
          <p className="mt-3 text-tc-graphite dark:text-tc-ash">
            Laboratorio principal: pantalla, batería, carga y trabajos de placa bajo microscopio. También <Link href="/reparaciones/reparacion-tablets-caba" className="tc-link underline underline-offset-4">tablets</Link> y{" "}
            <Link href="/reparaciones/reparacion-notebook-caba" className="tc-link underline underline-offset-4">notebooks</Link>. Confirmamos repuesto y plazo antes de avanzar.
          </p>
          <a href={`tel:${recoleta.phone.replace(/[^\d+]/g, "")}`} aria-label={`${recoleta.shortName}: ${recoleta.phone}`} className="tc-link mt-3 inline-flex min-h-11 items-center gap-2">
            <FaPhoneAlt aria-hidden className="shrink-0" /> {recoleta.phone}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/sucursales/caba/recoleta"
              className="tc-btn tc-btn-primary"
            >
              Ver ficha de sucursal
            </Link>
            <TrackedCtaLink href={buildWhatsappUrl(recoleta.whatsappText, recoleta.whatsapp)} external target="_blank" directBranch ctaName="branches_recoleta_whatsapp" ctaLocation="branches_card" ctaVariant="whatsapp" className="rounded-full border border-tc-success-ink/50 px-6 py-3 text-sm font-semibold text-tc-success-ink transition hover:bg-tc-success-soft dark:text-tc-success dark:hover:bg-tc-success/10">
              Cotizar en Recoleta
            </TrackedCtaLink>
            <a href={recoleta.mapUrl} target="_blank" rel="noopener noreferrer" className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">Cómo llegar a Recoleta</a>
          </div>
        </article>

        <article className="bg-tc-charcoal rounded-[28px] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tc-link">
            Sucursal 2
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-tc-charcoal dark:text-tc-silk">
            Belgrano (CABA)
          </h2>
          <p className="mt-1 text-sm text-tc-graphite dark:text-tc-ash">
            Amenábar 2032 · Lun–Vie 10:30–18:00
          </p>
          <p className="mt-3 text-tc-graphite dark:text-tc-ash">
            Pantalla, batería, carga, placa y recuperación por agua. Consultá repuesto y plazo antes de acercarte.
          </p>
          <a href={`tel:${belgrano.phone.replace(/[^\d+]/g, "")}`} aria-label={`${belgrano.shortName}: ${belgrano.phone}`} className="tc-link mt-3 inline-flex min-h-11 items-center gap-2">
            <FaPhoneAlt aria-hidden className="shrink-0" /> {belgrano.phone}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/sucursales/caba/belgrano"
              className="tc-btn tc-btn-primary"
            >
              Ver ficha de sucursal
            </Link>
            <TrackedCtaLink href={buildWhatsappUrl(belgrano.whatsappText, belgrano.whatsapp)} external target="_blank" directBranch ctaName="branches_belgrano_whatsapp" ctaLocation="branches_card" ctaVariant="whatsapp" className="rounded-full border border-tc-success-ink/50 px-6 py-3 text-sm font-semibold text-tc-success-ink transition hover:bg-tc-success-soft dark:text-tc-success dark:hover:bg-tc-success/10">
              Cotizar en Belgrano
            </TrackedCtaLink>
            <a href={belgrano.mapUrl} target="_blank" rel="noopener noreferrer" className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">Cómo llegar a Belgrano</a>
          </div>
        </article>
      </section>

      <nav
        aria-label="Cómo llegar desde otros barrios"
        className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm"
      >
        <span className="inline-flex items-center gap-2 text-tc-ash">
          <FaMapMarkedAlt aria-hidden="true" />
          ¿Venís desde otro barrio?
        </span>
        <Link href="/zonas/palermo" className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">
          Desde Palermo
        </Link>
        <Link href="/zonas/balvanera" className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">
          Desde Balvanera / Once
        </Link>
      </nav>
      <p className="text-center text-sm">
        <Link href="/en/phone-repair-buenos-aires" hrefLang="en" lang="en" className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">
          Phone repair in English
        </Link>
      </p>

      <section aria-labelledby="cerca-title" className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 id="cerca-title" className="tc-heading text-balance">{FAQS[0].question}</h2>
          <p className="tc-body mt-5">{FAQS[0].answer}</p>
        </div>
        <dl className="space-y-6 lg:pt-2">
          {FAQS.slice(1).map(({ question, answer }) => (
            <div key={question}>
              <dt className="tc-subheading">{question}</dt>{" "}
              <dd className="tc-body mt-1">{answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-14">
        <RepairPriceTable brand="celular" title="¿Cuánto sale el arreglo de un celular?" prices={POPULAR_REPAIR_PRICES} updatedLabel={PRICES_UPDATED_LABEL} singlePriceColumn />
      </div>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <BranchMap
          address={`${recoleta.street}, ${recoleta.neighborhood}, CABA`}
          name={recoleta.shortName}
        />
        <BranchMap
          address={`${belgrano.street}, ${belgrano.neighborhood}, CABA`}
          name={belgrano.shortName}
        />
      </section>

      <section className="mt-10">
        <GoogleReviewsAPI />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd([collectionJsonLd, faqPageJsonLd(FAQS)]) }}
      />
    </section>
      <ClosingCta title="Contanos qué le pasa a tu celular" text="Mandanos marca, modelo y falla. Te decimos precio, plazo y qué sucursal te conviene.">
        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="branches_bottom_budget" ctaLocation="branches_bottom" ctaVariant="primary" className="tc-btn tc-btn-primary">
          Pedir presupuesto
        </TrackedCtaLink>
      </ClosingCta>
    </>
  );
}
