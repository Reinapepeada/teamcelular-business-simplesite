import RepairFaqList from "@/components/repairs/RepairFaqList";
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
import { BUSINESS_PROFILE } from "@/lib/businessProfile";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { STORE_SHIPPING_MESSAGE } from "@/lib/storeShipping";

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/tienda`;

export const dynamic = "force-dynamic";

const storeFaqs = [
  {
    question: "¿Cómo valido la compatibilidad antes de comprar?",
    answer:
      "Nos escribís por WhatsApp con marca, modelo y producto que te interesa. Confirmamos compatibilidad antes de pagar para evitar compras equivocadas.",
  },
  {
    question: "¿Hacen envíos o solo retiro en sucursal?",
    answer: `Hacemos las dos cosas: enviamos por correo a todo el país o retirás gratis en ${BUSINESS_PROFILE.primaryAddress.street}, ${BUSINESS_PROFILE.primaryAddress.neighborhood}. Algunos productos solo se retiran y la ficha lo indica. ${STORE_SHIPPING_MESSAGE}`,
  },
  {
    question: "¿Qué pasa si no encuentro el repuesto exacto?",
    answer:
      "Te ayudamos a buscar alternativa compatible o te derivamos al servicio técnico si conviene reparar en lugar de comprar una pieza.",
  },
  {
    question: "¿Puedo comprar y pedir la instalación?",
    answer:
      "Sí. Podemos evaluar la instalación según el producto y el equipo. Te confirmamos alcance, costo y tiempos antes de avanzar.",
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
    description: `${pagina && `${pagina}. `}Cargadores, cables, auriculares y power banks. Envío a todo el país o retiro en Recoleta. ¿Buscás un repuesto? Consultanos la compatibilidad.`,
    robots: {
      index: shouldIndex,
      follow: true,
    },
    languages: {
      "es-AR": canonicalPath,
    },
    openGraphTitle: "Repuestos y Accesorios para Celulares en CABA | Team Celular",
    openGraphDescription:
      "Cargadores, cables, auriculares y power banks. Envío a todo el país o retiro en Recoleta.",
    openGraphImageAlt: "Tienda de repuestos para celulares - Team Celular Recoleta",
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
                Envío a todo el país o retiro en Recoleta
              </p>
            </div>
                <TrackedCtaLink
                  href="https://wa.me/5491151034595?text=Hola%20Team%20Celular,%20necesito%20ayuda%20para%20elegir%20un%20accesorio"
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
          emptyMessage="No encontramos productos con esos filtros. Probá otra marca, categoría o rango de precio."
        />
      </section>

      <section className="mx-auto max-w-screen-2xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="border-t border-tc-smoke pt-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="space-y-3">
              <h2 className="tc-heading">
                ¿No sabés qué repuesto elegir?
              </h2>
              <p className="max-w-3xl text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                Te ayudamos a validar compatibilidad por marca y modelo antes de pagar. Si el cambio no conviene, te derivamos al servicio de reparación.
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/reparaciones/cambio-pantalla-caba" className="tc-link inline-flex min-h-11 items-center pr-4 text-[15px]">
                  Cambio de pantalla
                </Link>
                <Link href="/reparaciones/cambio-bateria-caba" className="tc-link inline-flex min-h-11 items-center pr-4 text-[15px]">
                  Cambio de batería
                </Link>
                <Link href="/reparaciones/cambio-pin-carga-caba" className="tc-link inline-flex min-h-11 items-center pr-4 text-[15px]">
                  Cambio de pin de carga
                </Link>
                <Link href="/guias/reparacion-iphone-buenos-aires" className="tc-link inline-flex min-h-11 items-center pr-4 text-[15px]">
                  Guía iPhone
                </Link>
                <Link href="/guias/reparacion-samsung-buenos-aires" className="tc-link inline-flex min-h-11 items-center pr-4 text-[15px]">
                  Guía Samsung
                </Link>
                <Link href="/guias/reparacion-xiaomi-buenos-aires" className="tc-link inline-flex min-h-11 items-center pr-4 text-[15px]">
                  Guía Xiaomi
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <TrackedCtaLink
                href="https://wa.me/5491151034595?text=Hola%20Team%20Celular,%20quiero%20validar%20compatibilidad%20de%20un%20accesorio"
                ctaName="store_strip_whatsapp"
                ctaLocation="store_conversion_strip"
                ctaVariant="whatsapp"
                external
                target="_blank"
                className="tc-btn tc-btn-ghost"
              >
                Validar en WhatsApp
              </TrackedCtaLink>
              <TrackedCtaLink
                href="/presupuesto-reparacion#solicitar-presupuesto"
                ctaName="store_strip_budget"
                ctaLocation="store_conversion_strip"
                ctaVariant="primary"
                className="tc-btn tc-btn-primary"
              >
                Pedir diagnóstico
              </TrackedCtaLink>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-screen-2xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="border-t border-tc-smoke pt-8">
          <h2 className="tc-heading">
            Preguntas frecuentes de compra
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-tc-graphite dark:text-tc-ash">
            Lo que más nos consultan antes de comprar.
          </p>
          <div className="mt-6"><RepairFaqList items={storeFaqs} /></div>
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
