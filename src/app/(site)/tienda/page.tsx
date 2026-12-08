import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import CatalogFilters from "@/components/store/CatalogFilters";
import CatalogCategoryLinks from "@/components/store/CatalogCategoryLinks";
import CatalogResults from "@/components/store/CatalogResults";
import {
  buildPageHref,
  getCatalogFilters,
  getCatalogPage,
  isCatalogIndexable,
  normalizeCatalogFilters,
  type CatalogSearchParams,
} from "@/lib/catalog";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { STORE_SHIPPING_MESSAGE } from "@/lib/storeShipping";

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/tienda`;

export const dynamic = "force-dynamic";

const storeFaqs = [
  {
    question: "Como valido compatibilidad antes de comprar?",
    answer:
      "Nos escribis por WhatsApp con marca, modelo y producto que te interesa. Confirmamos compatibilidad antes de pagar para evitar compras equivocadas.",
  },
  {
    question: "¿Hacen envíos o solo retiro en sucursal?",
    answer: `Retiro en el local o envío a domicilio. ${STORE_SHIPPING_MESSAGE}`,
  },
  {
    question: "Que pasa si no encuentro el repuesto exacto?",
    answer:
      "Te ayudamos a buscar alternativa compatible o te derivamos al servicio tecnico si conviene reparar en lugar de comprar una pieza.",
  },
  {
    question: "Puedo comprar y pedir instalacion tecnica?",
    answer:
      "Si. Podemos evaluar instalacion segun el producto y el equipo. Te confirmamos alcance, costo y tiempos antes de avanzar.",
  },
];

export async function generateMetadata({
  searchParams,
}: {
  searchParams?: Promise<CatalogSearchParams>;
}): Promise<Metadata> {
  const filters = normalizeCatalogFilters((await searchParams) ?? {});
  // Una página vacía ya responde 404 en el cuerpo: no hace falta leer el catálogo acá.
  const shouldIndex = isCatalogIndexable(filters);
  // Un filtro apunta al catálogo base: su `?page=2` no es la página 2 del catálogo.
  const canonicalPath = buildPageHref("/tienda", normalizeCatalogFilters({}), shouldIndex ? filters.page : 1);
  // Sin esto cada página repite el title y la description de la primera.
  const pagina = filters.page > 1 ? `Página ${filters.page}` : "";

  return buildWebsiteMetadata({
    path: canonicalPath,
    title: `Repuestos y Accesorios para Celulares en CABA${pagina && ` - ${pagina}`} | Team Celular`,
    description: `${pagina && `${pagina}. `}Repuestos, fundas y cargadores para celular. Retiro en el local o envío a domicilio. Consultanos por compatibilidad antes de comprar.`,
    robots: {
      index: shouldIndex,
      follow: true,
    },
    languages: {
      "es-AR": canonicalPath,
    },
    openGraphTitle: "Repuestos y Accesorios para Celulares en CABA | Team Celular",
    openGraphDescription:
      "Repuestos, fundas y cargadores con asesoramiento. Retiro en el local o envío a domicilio.",
    openGraphImagePath: "/images/cargadores.webp",
    openGraphImageDimensions: { width: 894, height: 858 },
    openGraphImageAlt: "Cargadores y cables para celulares",
    twitterTitle: "Repuestos y Accesorios para Celulares en CABA | Team Celular",
    twitterDescription: "Team Celular, Paraguay 2451 Recoleta. Validamos compatibilidad por WhatsApp antes de pagar.",
  });
}

export default async function TiendaPage({
  searchParams,
}: {
  searchParams?: Promise<CatalogSearchParams>;
}) {
  const filters = normalizeCatalogFilters((await searchParams) ?? {});
  // La primera foto debe precargarse en el head, antes de emitir el catálogo.
  // Ambas lecturas siguen en paralelo y conservan precio/stock sin caché.
  const catalogPage = getCatalogPage(filters);
  const [filterOptions, { products }] = await Promise.all([getCatalogFilters(), catalogPage]);
  // Más allá de la última página no hay catálogo: 404, no un 200 vacío.
  if (filters.page > 1 && products.length === 0) notFound();

  return (
    <div className="w-full bg-tc-paper pb-16 dark:bg-tc-canvas">
      <div className="mx-auto max-w-screen-2xl px-4 py-3 sm:py-6 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm text-tc-graphite dark:text-tc-ash">
          <Link href="/" className="transition hover:text-tc-link-ink dark:hover:text-tc-link">
            Inicio
          </Link>
          <span>/</span>
          <span className="font-semibold text-tc-canvas dark:text-tc-silk">Tienda</span>
        </nav>
      </div>

      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Tienda", url: PAGE_URL },
        ]}
      />

      <section className="mx-auto max-w-screen-2xl px-4 pb-4 sm:px-6 sm:pb-8 lg:px-8">
        <div className="flex flex-col justify-between gap-4 py-3 sm:flex-row sm:items-center sm:py-5">
            <div className="space-y-2 sm:space-y-3">
              <h1 className="text-xl font-semibold tracking-tight text-tc-canvas dark:text-tc-silk sm:text-3xl">
                Repuestos y accesorios<span className="hidden sm:inline"> para tu celular</span>
              </h1>
              <p className="text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                Retiro en el local o envío a domicilio
              </p>
            </div>
                <TrackedCtaLink
                  href="https://wa.me/5491151034595?text=Hola%20Team%20Celular,%20necesito%20ayuda%20para%20elegir%20un%20repuesto"
                  ctaName="store_hero_whatsapp"
                  ctaLocation="store_hero_panel"
                  ctaVariant="whatsapp"
                  external
                  target="_blank"
                  className="hidden min-h-11 shrink-0 items-center justify-center rounded-full border border-tc-line px-4 text-sm font-medium text-tc-graphite transition hover:border-tc-action hover:text-tc-link-ink dark:hover:text-tc-link dark:border-tc-graphite dark:text-tc-ash sm:inline-flex"
                >
                  ¿Necesitás ayuda para elegir?
                </TrackedCtaLink>
        </div>
      </section>

      <CatalogCategoryLinks categories={filterOptions.categories} />

      <section className="mx-auto grid max-w-screen-2xl items-start gap-6 px-4 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-8">
        <CatalogFilters
          basePath="/tienda"
          filters={filters}
          options={filterOptions}
        />
        <CatalogResults
          catalogPage={catalogPage}
          basePath="/tienda"
          filters={filters}
          siteUrl={SITE_URL}
          title="Productos para compra inmediata"
          emptyMessage="No encontramos productos con esos filtros. Prueba otra marca, categoria o rango de precio."
        />
      </section>

      <section className="mx-auto max-w-screen-2xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-tc-mist/80 bg-tc-paper/90 p-6 shadow-sm dark:border-tc-graphite/70 dark:bg-tc-charcoal/85 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold tracking-tight text-tc-charcoal dark:text-tc-silk">
                No sabes que repuesto elegir?
              </h2>
              <p className="max-w-3xl text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                Te ayudamos a validar compatibilidad por marca y modelo antes de pagar. Si el cambio no conviene, te derivamos al servicio de reparacion para evitar compras innecesarias.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/reparacion-iphone-buenos-aires" className="inline-flex min-h-11 items-center rounded-full border border-tc-line/80 bg-tc-paper px-4 py-2 text-[13px] font-semibold text-tc-graphite transition hover:border-tc-action/35 hover:text-tc-link-ink dark:hover:text-tc-link dark:border-tc-graphite/70 dark:bg-tc-charcoal/70 dark:text-tc-ash">
                  Guia iPhone
                </Link>
                <Link href="/guias/reparacion-samsung-buenos-aires" className="inline-flex min-h-11 items-center rounded-full border border-tc-line/80 bg-tc-paper px-4 py-2 text-[13px] font-semibold text-tc-graphite transition hover:border-tc-action/35 hover:text-tc-link-ink dark:hover:text-tc-link dark:border-tc-graphite/70 dark:bg-tc-charcoal/70 dark:text-tc-ash">
                  Guia Samsung
                </Link>
                <Link href="/guias/reparacion-xiaomi-buenos-aires" className="inline-flex min-h-11 items-center rounded-full border border-tc-line/80 bg-tc-paper px-4 py-2 text-[13px] font-semibold text-tc-graphite transition hover:border-tc-action/35 hover:text-tc-link-ink dark:hover:text-tc-link dark:border-tc-graphite/70 dark:bg-tc-charcoal/70 dark:text-tc-ash">
                  Guia Xiaomi
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <TrackedCtaLink
                href="https://wa.me/5491151034595?text=Hola%20Team%20Celular,%20quiero%20validar%20compatibilidad%20de%20un%20repuesto"
                ctaName="store_strip_whatsapp"
                ctaLocation="store_conversion_strip"
                ctaVariant="whatsapp"
                external
                target="_blank"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-tc-success-ink px-5 text-sm font-semibold text-tc-paper transition hover:bg-tc-success-hover"
              >
                Validar en WhatsApp
              </TrackedCtaLink>
              <TrackedCtaLink
                href="/presupuesto-reparacion#solicitar-presupuesto"
                ctaName="store_strip_budget"
                ctaLocation="store_conversion_strip"
                ctaVariant="primary"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-tc-action px-5 text-sm font-semibold text-tc-paper transition hover:bg-tc-action-hover"
              >
                Pedir diagnostico
              </TrackedCtaLink>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-screen-2xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-tc-mist/80 bg-tc-paper/90 p-6 shadow-sm dark:border-tc-graphite/70 dark:bg-tc-charcoal/85 md:p-8">
          <h2 className="text-2xl font-bold tracking-tight text-tc-charcoal dark:text-tc-silk">
            Preguntas frecuentes de compra
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-tc-graphite dark:text-tc-ash">
            Resolvemos lo mas comun antes de comprar para que elijas bien y cierres rapido.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {storeFaqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-tc-mist/80 bg-tc-silk/90 p-5 dark:border-tc-graphite/70 dark:bg-tc-smoke/70"
              >
                <summary className="cursor-pointer text-base font-semibold text-tc-charcoal dark:text-tc-silk">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: storeFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
            isPartOf: {
              "@type": "WebPage",
              "@id": PAGE_URL,
            },
          }),
        }}
      />
    </div>
  );
}
