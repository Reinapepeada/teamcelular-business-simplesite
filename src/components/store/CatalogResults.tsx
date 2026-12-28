import StoreImage from "./StoreImage";
import { merchantId } from "@/lib/merchantId";
import Link from "next/link";
import CatalogRetryButton from "./CatalogRetryButton";
import { etiquetaCondicion, type VidrieraProduct } from "@/lib/fixbeeCatalog";
import AddToCartButton from "@/components/store/AddToCartButton";
import {
    buildItemListJsonLd,
    buildPageHref,
    getCatalogPage,
    type CatalogFiltersState,
} from "@/lib/catalog";
import { buildProductSlug, slugify } from "@/lib/productSlug";
import { serializeJsonLd } from "@/lib/jsonLd";
import TrackView from "@/components/analytics/TrackView";

interface CatalogResultsProps {
    basePath: string;
    filters: CatalogFiltersState;
    forcedCategoryName?: string;
    siteUrl: string;
    title?: string;
    emptyMessage?: string;
    catalogPage?: ReturnType<typeof getCatalogPage>;
}

function formatPrice(price: number) {
    return new Intl.NumberFormat("es-AR").format(price);
}

function getProductImage(product: VidrieraProduct) {
    return (
        product.variants?.find((variant) => variant.images?.length)?.images?.[0]
            ?.image_url || "/placeholder.jpg"
    );
}

function getProductStock(product: VidrieraProduct) {
    return product.variants?.reduce(
        (total, variant) => total + (variant.stock || 0),
        0,
    );
}

function getPageNumbers(currentPage: number, totalPages: number) {
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 2);
    const pages: number[] = [];

    for (let page = start; page <= end; page += 1) {
        pages.push(page);
    }

    return pages;
}

function CatalogPagination({
    basePath,
    filters,
    currentPage,
    totalPages,
}: {
    basePath: string;
    filters: CatalogFiltersState;
    currentPage: number;
    totalPages: number;
}) {
    if (totalPages <= 1) {
        return null;
    }

    const pages = getPageNumbers(currentPage, totalPages);

    return (
        <nav
            aria-label="Paginacion de productos"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
            <Link
                href={buildPageHref(basePath, filters, Math.max(1, currentPage - 1))}
                prefetch={false}
                aria-disabled={currentPage === 1}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-medium transition ${
                    currentPage === 1
                        ? "pointer-events-none border-tc-mist dark:border-tc-graphite/70 text-tc-ash"
                        : "border-tc-line text-tc-graphite dark:text-tc-ash hover:border-tc-action hover:text-tc-link-ink dark:hover:text-tc-link"
                }`}
            >
                Anterior
            </Link>
            {pages[0] > 1 ? (
                <Link
                    href={buildPageHref(basePath, filters, 1)}
                    prefetch={false}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-tc-line dark:border-tc-graphite px-4 text-sm font-medium text-tc-graphite dark:text-tc-ash transition hover:border-tc-action hover:text-tc-link-ink dark:hover:text-tc-link"
                >
                    1
                </Link>
            ) : null}
            {pages[0] > 2 ? (
                <span className="px-1 text-sm text-tc-graphite dark:text-tc-ash">...</span>
            ) : null}
            {pages.map((page) => (
                <Link
                    key={page}
                    href={buildPageHref(basePath, filters, page)}
                    prefetch={false}
                    aria-current={page === currentPage ? "page" : undefined}
                    className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-medium transition ${
                        page === currentPage
                            ? "border-tc-action bg-tc-action text-tc-paper"
                            : "border-tc-line text-tc-graphite dark:text-tc-ash hover:border-tc-action hover:text-tc-link-ink dark:hover:text-tc-link"
                    }`}
                >
                    {page}
                </Link>
            ))}
            {pages[pages.length - 1] < totalPages - 1 ? (
                <span className="px-1 text-sm text-tc-graphite dark:text-tc-ash">...</span>
            ) : null}
            {pages[pages.length - 1] < totalPages ? (
                <Link
                    href={buildPageHref(basePath, filters, totalPages)}
                    prefetch={false}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-tc-line dark:border-tc-graphite px-4 text-sm font-medium text-tc-graphite dark:text-tc-ash transition hover:border-tc-action hover:text-tc-link-ink dark:hover:text-tc-link"
                >
                    {totalPages}
                </Link>
            ) : null}
            <Link
                href={buildPageHref(
                    basePath,
                    filters,
                    Math.min(totalPages, currentPage + 1),
                )}
                prefetch={false}
                aria-disabled={currentPage === totalPages}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-medium transition ${
                    currentPage === totalPages
                        ? "pointer-events-none border-tc-mist dark:border-tc-graphite/70 text-tc-ash"
                        : "border-tc-line text-tc-graphite dark:text-tc-ash hover:border-tc-action hover:text-tc-link-ink dark:hover:text-tc-link"
                }`}
            >
                Siguiente
            </Link>
        </nav>
    );
}

// En móvil la primera fila tiene dos tarjetas: son las que compiten por prioridad de carga.
const FOTOS_PRIORITARIAS = 2;
const catalogGrid = "mt-4 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-6 sm:gap-x-5 sm:gap-y-10 xl:grid-cols-3";

export function ProductCard({
    product,
    prioridad = false,
    sizes = "(max-width: 639px) calc(50vw - 22px), (max-width: 1023px) calc(50vw - 34px), (max-width: 1279px) calc(50vw - 184px), (max-width: 1535px) calc(33.33vw - 129px), 384px",
}: { product: VidrieraProduct; prioridad?: boolean; sizes?: string }) {
    const productImage = getProductImage(product);
    const stock = getProductStock(product);
    const productHref = `/tienda/${buildProductSlug(product)}`;
    const condition = etiquetaCondicion(product.storeCondition);

    return (
        <article className="flex h-full min-w-0 flex-col">
            <Link
                href={productHref}
                data-product-slug={product.storeSlug}
                prefetch={false}
                className="group block"
                aria-label={`Ver ${product.name}`}
            >
                <div className="relative aspect-square bg-tc-silk">
                    <StoreImage
                        src={productImage}
                        alt={product.name}
                        fill
                        priority={prioridad}
                        className="object-contain"
                        sizes={sizes}
                    />
                </div>
                <h3 className="mt-3 line-clamp-2 break-words text-sm font-medium leading-snug text-tc-canvas underline-offset-4 group-hover:underline sm:line-clamp-none sm:text-base dark:text-tc-silk">
                    {product.name}
                </h3>
            </Link>

            {(product.category?.name || product.brand?.name) && (
                <p className="mt-1 hidden flex-wrap items-baseline gap-x-2 text-sm leading-6 text-tc-graphite sm:flex dark:text-tc-ash">
                    {product.category?.name ? (
                        <Link
                            href={`/tienda/categoria/${slugify(product.category.name)}`}
                            prefetch={false}
                            className="underline-offset-4 hover:underline"
                        >
                            {product.category.name}
                        </Link>
                    ) : null}
                    {product.category?.name && product.brand?.name && <span aria-hidden="true">·</span>}
                    {product.brand?.name}
                </p>
            )}

            <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-base font-semibold tabular-nums text-tc-canvas sm:text-lg dark:text-tc-silk">
                    ${formatPrice(product.retail_price)}
                </span>
                {condition && <span className="text-xs text-tc-graphite dark:text-tc-ash">{condition}</span>}
            </p>

            {stock > 0 && stock < 10 ? (
                <p className="mt-1 text-xs text-tc-warning-ink dark:text-tc-warning">
                    {stock === 1 ? "Última unidad" : `Últimas ${stock} unidades`}
                </p>
            ) : stock > 0 ? (
                <p className="mt-1 text-xs text-tc-graphite dark:text-tc-ash">Stock disponible</p>
            ) : null}

            <div className="mt-auto pt-1">
                <AddToCartButton product={product} storeSlug={product.storeSlug} />
            </div>
        </article>
    );
}

export function CatalogResultsFallback() {
    return (
        <section aria-hidden="true" className="min-w-0 motion-safe:animate-pulse">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="h-6 w-52 bg-tc-mist dark:bg-tc-smoke" />
                <div className="h-4 w-20 bg-tc-mist dark:bg-tc-smoke" />
            </div>

            <div className={catalogGrid}>
                {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index}>
                        <div className="aspect-square bg-tc-mist dark:bg-tc-smoke" />
                        <div className="mt-3 h-4 w-4/5 bg-tc-mist dark:bg-tc-smoke" />
                        <div className="mt-2 h-4 w-20 bg-tc-mist dark:bg-tc-smoke" />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default async function CatalogResults({
    basePath,
    filters,
    forcedCategoryName,
    siteUrl,
    title = "Productos disponibles",
    emptyMessage = "No encontramos productos con esos filtros.",
    catalogPage,
}: CatalogResultsProps) {
    const data = await (catalogPage ?? getCatalogPage(
        filters,
        forcedCategoryName,
    ));
    if (data.error) {
        return (
            <section className="rounded-3xl border border-tc-mist bg-tc-paper p-8 text-center dark:border-tc-graphite dark:bg-tc-charcoal">
                <h2 className="text-xl font-semibold text-tc-canvas dark:text-tc-silk">No pudimos cargar la tienda</h2>
                <p className="mt-2 text-sm text-tc-graphite dark:text-tc-ash">Probá de nuevo en unos instantes.</p>
                <CatalogRetryButton />
                <TrackView eventName="catalog_error" properties={{ error_code: "catalog_unavailable" }} />
            </section>
        );
    }
    const products = (data.products || []) as VidrieraProduct[];
    const totalPages = Math.max(1, data.pages || 1);
    const currentPage = Math.max(1, data.page || filters.page || 1);
    const total = data.total || products.length;

    return (
        <section className="min-w-0">
            <TrackView eventName={products.length ? "view_item_list" : "catalog_no_results"} properties={{
                item_list_id: basePath, result_count: total, page_number: currentPage,
                has_search: !!filters.search, has_filters: !!(filters.categories.length || filters.brands.length || filters.minPrice || filters.maxPrice || filters.sort),
                items: products.map(product => ({ item_id: merchantId(product.storeSlug || ""), item_name: product.name, price: product.retail_price, quantity: 1 })),
            }} />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="text-lg font-semibold text-tc-canvas sm:text-2xl dark:text-tc-silk">
                    {title}
                </h2>
                <p className="text-sm text-tc-graphite dark:text-tc-ash">
                    {total} resultado{total === 1 ? "" : "s"}
                    {currentPage > 1 ? ` en la página ${currentPage}` : ""}
                </p>
            </div>

            {products.length > 0 ? (
                <>
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: serializeJsonLd(buildItemListJsonLd(products, siteUrl)),
                        }}
                    />
                    <div className={catalogGrid}>
                        {products.map((product, index) => (
                            <ProductCard key={product.storeSlug} product={product} prioridad={index < FOTOS_PRIORITARIAS} />
                        ))}
                    </div>
                    <CatalogPagination
                        basePath={basePath}
                        filters={filters}
                        currentPage={currentPage}
                        totalPages={totalPages}
                    />
                </>
            ) : (
                <div className="mt-6 rounded-3xl border border-dashed border-tc-line dark:border-tc-graphite bg-tc-silk dark:bg-tc-smoke/70 p-8 text-center">
                    <p className="text-lg font-semibold text-tc-charcoal dark:text-tc-silk">
                        Sin resultados por ahora
                    </p>
                    <p className="mt-2 text-sm text-tc-graphite dark:text-tc-ash">{emptyMessage}</p>
                    <Link
                        href={basePath}
                        className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-tc-action px-5 text-sm font-semibold text-tc-paper transition hover:bg-tc-action-hover"
                    >
                        Ver todo el catalogo
                    </Link>
                </div>
            )}
        </section>
    );
}
