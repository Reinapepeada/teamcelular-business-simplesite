import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import CatalogFilters from "@/components/store/CatalogFilters";
import CatalogCategoryLinks from "@/components/store/CatalogCategoryLinks";
import { getCategoryContent } from "@/lib/catalogCategories";
import { INFO_GUIDES } from "@/lib/infoGuides";
import CatalogResults from "@/components/store/CatalogResults";
import {
  buildPageHref,
  getCatalogCategoryBySlug,
  getCatalogFilters,
  getCatalogPage,
  isCatalogIndexable,
  normalizeCatalogFilters,
  type CatalogSearchParams,
} from "@/lib/catalog";
import { slugify } from "@/lib/productSlug";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { getPrimaryImage } from "@/services/products";

const SITE_URL = getSiteUrl();

// Guía de compra de cada categoría de accesorios, por slug de categoría.
const CATEGORY_GUIDE: Record<string, { path: string; title: string }> = {
  cargador: INFO_GUIDES.cargador,
  cable: INFO_GUIDES.cargador,
  "power-bank": INFO_GUIDES.powerBank,
  "cargador-portatil": INFO_GUIDES.powerBank,
};

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<CatalogSearchParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCatalogCategoryBySlug(String(slug));

  if (!category) {
    return buildWebsiteMetadata({
      path: "/tienda",
      title: "Categoria no encontrada | Team Celular",
      description: "Esta categoria no esta disponible en Team Celular.",
      robots: { index: false, follow: false },
    });
  }

  const canonicalSlug = slugify(category.name);
  const filters = normalizeCatalogFilters((await searchParams) ?? {});
  // Un filtro apunta a la categoría base: su `?page=2` no es la página 2 de la categoría.
  const canonicalPath = buildPageHref(
    `/tienda/categoria/${canonicalSlug}`,
    normalizeCatalogFilters({}),
    isCatalogIndexable(filters) ? filters.page : 1,
  );
  // Sin esto cada página repite el title y la description de la primera.
  const pagina = filters.page > 1 ? `Página ${filters.page}` : "";
  const categoryPage = await getCatalogPage(
    {
      ...filters,
      categories: [],
    },
    category.name,
  );
  const hasProducts = (categoryPage.products || []).length > 0;
  const shouldIndex = hasProducts && isCatalogIndexable(filters);

  // Category names arrive from the API with stray whitespace ("Modulos "),
  // which shipped a double space into every title.
  const content = getCategoryContent(category.name);
  const categoryName = content.title;
  const productCount = categoryPage.total;
  const representativeProduct = categoryPage.products.find((product) => getPrimaryImage(product) !== "/placeholder.jpg");
  const previewImage = representativeProduct ? getPrimaryImage(representativeProduct) : "/images/cargadores.webp";

  const snippetTitle = `${categoryName} en CABA${pagina && ` - ${pagina}`} | Team Celular`;
  // The count keeps each category's snippet distinct instead of shipping one
  // identical description across every category page.
  const stockText = productCount > 0 ? `${productCount} productos publicados. ` : '';
  const rawCatDesc = `${pagina && `${pagina}. `}${categoryName} en Team Celular. ${stockText}Retiro en Recoleta o envío según producto. Consultá compatibilidad antes de comprar.`;
  const snippetDescription = rawCatDesc.length > 155 ? rawCatDesc.slice(0, 152) + '...' : rawCatDesc;

  return buildWebsiteMetadata({
    path: canonicalPath,
    title: snippetTitle,
    description: snippetDescription,
    robots: {
      index: shouldIndex,
      follow: true,
    },
    languages: {
      "es-AR": canonicalPath,
    },
    openGraphTitle: snippetTitle,
    openGraphDescription: `Team Celular, Paraguay 2451 Recoleta. ${category.name} para celular con asesoramiento real y retiro en CABA.`,
    openGraphImagePath: previewImage,
    openGraphImageAlt: representativeProduct?.name ?? "Cargadores y cables para celulares",
    twitterTitle: snippetTitle,
    twitterDescription: `Team Celular, Paraguay 2451 Recoleta. ${category.name} con retiro en Recoleta o envío según producto.`,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<CatalogSearchParams>;
}) {
  const [{ slug }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams,
  ]);
  const filters = normalizeCatalogFilters(resolvedSearchParams ?? {});
  const [category, filterOptions] = await Promise.all([
    getCatalogCategoryBySlug(String(slug)),
    getCatalogFilters(),
  ]);

  if (!category) {
    notFound();
  }

  const canonicalSlug = slugify(category.name);
  if (slug !== canonicalSlug) {
    permanentRedirect(`/tienda/categoria/${canonicalSlug}`);
  }

  // Resolver antes de emitir HTML evita enviar 200 si luego falla el catálogo.
  const catalogPage = getCatalogPage({ ...filters, categories: [] }, category.name);
  // Más allá de la última página no hay catálogo: 404, no un 200 vacío.
  if (filters.page > 1 && (await catalogPage).products.length === 0) notFound();

  const categoryUrl = `${SITE_URL}/tienda/categoria/${canonicalSlug}`;
  const guide = Object.hasOwn(CATEGORY_GUIDE, canonicalSlug) ? CATEGORY_GUIDE[canonicalSlug] : undefined;
  const content = getCategoryContent(category.name);
  const relatedCategories = filterOptions.categories.filter((name) =>
    content.relatedSlugs.includes(slugify(name)),
  );

  return (
    <div className="w-full bg-tc-paper pb-16 dark:bg-tc-canvas">
      <div className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm text-tc-graphite dark:text-tc-ash">
          <Link href="/" className="transition hover:text-tc-link-ink dark:hover:text-tc-link">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/tienda" className="transition hover:text-tc-link-ink dark:hover:text-tc-link">
            Tienda
          </Link>
          <span>/</span>
          <span className="font-semibold text-tc-canvas dark:text-tc-silk">{category.name}</span>
        </nav>
      </div>

      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Tienda", url: `${SITE_URL}/tienda` },
          { name: category.name, url: categoryUrl },
        ]}
      />

      <section className="mx-auto max-w-screen-2xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="py-3 sm:py-5">
          <h1 className="text-3xl font-semibold tracking-tight text-tc-canvas dark:text-tc-silk sm:text-4xl">
            {content.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-tc-graphite dark:text-tc-ash">
            {content.description}
          </p>
        </div>
      </section>

      <CatalogCategoryLinks categories={filterOptions.categories} activeSlug={canonicalSlug} />

      <section className="mx-auto grid max-w-screen-2xl gap-6 px-4 sm:px-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:px-8">
        <CatalogFilters
          basePath={`/tienda/categoria/${canonicalSlug}`}
          filters={filters}
          options={filterOptions}
          forcedCategoryName={category.name}
        />
        <CatalogResults
          catalogPage={catalogPage}
          basePath={`/tienda/categoria/${canonicalSlug}`}
          filters={{
            ...filters,
            categories: [],
          }}
          forcedCategoryName={category.name}
          siteUrl={SITE_URL}
          title={`Productos en ${category.name}`}
          emptyMessage={`No encontramos productos en ${category.name} con esos filtros. Prueba otra marca o rango de precio.`}
        />
      </section>

      <section aria-labelledby="category-buying-advice" className="mx-auto max-w-screen-2xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-tc-mist bg-tc-paper p-6 dark:border-tc-graphite/70 dark:bg-tc-charcoal">
          <h2 id="category-buying-advice" className="text-xl font-semibold">Qué revisar antes de elegir</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-tc-graphite dark:text-tc-ash">{content.buyingAdvice}</p>
          {relatedCategories.length > 0 ? (
            <p className="mt-4 text-sm leading-7">
              Compará también: {relatedCategories.map((name, index) => (
                <span key={name}>
                  {index > 0 ? ", " : ""}
                  <Link href={`/tienda/categoria/${slugify(name)}`} prefetch={false} className="underline underline-offset-4">
                    {getCategoryContent(name).title}
                  </Link>
                </span>
              ))}.
            </p>
          ) : null}
          {guide ? <p className="mt-3 text-sm">Guía de compra: <Link href={guide.path} className="underline underline-offset-4">{guide.title}</Link></p> : null}
          <p className="mt-3 text-sm"><Link href="/tienda" className="underline underline-offset-4">Ver todo el catálogo de accesorios y repuestos</Link></p>
        </div>
      </section>
    </div>
  );
}

