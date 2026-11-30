import StoreImage from "./StoreImage";
import Link from "next/link";
import ProductCondition from "./ProductCondition";
import CatalogRetryButton from "./CatalogRetryButton";
import type { VidrieraProduct } from "@/lib/fixbeeCatalog";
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
                        ? "pointer-events-none border-slate-200 dark:border-slate-700/70 text-slate-400"
                        : "border-slate-300 text-slate-700 dark:text-slate-300 hover:border-primary hover:text-primary dark:hover:text-secondary"
                }`}
            >
                Anterior
            </Link>
            {pages[0] > 1 ? (
                <Link
                    href={buildPageHref(basePath, filters, 1)}
                    prefetch={false}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-slate-300 dark:border-slate-600 px-4 text-sm font-medium text-slate-700 dark:text-slate-300 transition hover:border-primary hover:text-primary dark:hover:text-secondary"
                >
                    1
                </Link>
            ) : null}
            {pages[0] > 2 ? (
                <span className="px-1 text-sm text-slate-500 dark:text-slate-400">...</span>
            ) : null}
            {pages.map((page) => (
                <Link
                    key={page}
                    href={buildPageHref(basePath, filters, page)}
                    prefetch={false}
                    aria-current={page === currentPage ? "page" : undefined}
                    className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-medium transition ${
                        page === currentPage
                            ? "border-primary bg-primary text-white"
                            : "border-slate-300 text-slate-700 dark:text-slate-300 hover:border-primary hover:text-primary dark:hover:text-secondary"
                    }`}
                >
                    {page}
                </Link>
            ))}
            {pages[pages.length - 1] < totalPages - 1 ? (
                <span className="px-1 text-sm text-slate-500 dark:text-slate-400">...</span>
            ) : null}
            {pages[pages.length - 1] < totalPages ? (
                <Link
                    href={buildPageHref(basePath, filters, totalPages)}
                    prefetch={false}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-slate-300 dark:border-slate-600 px-4 text-sm font-medium text-slate-700 dark:text-slate-300 transition hover:border-primary hover:text-primary dark:hover:text-secondary"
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
                        ? "pointer-events-none border-slate-200 dark:border-slate-700/70 text-slate-400"
                        : "border-slate-300 text-slate-700 dark:text-slate-300 hover:border-primary hover:text-primary dark:hover:text-secondary"
                }`}
            >
                Siguiente
            </Link>
        </nav>
    );
}

// En móvil la primera fila tiene dos tarjetas: son las que compiten por prioridad de carga.
const FOTOS_PRIORITARIAS = 2;

export function ProductCard({ product, prioridad = false }: { product: VidrieraProduct; prioridad?: boolean }) {
    const productImage = getProductImage(product);
    const stock = getProductStock(product);
    const productHref = `/tienda/${buildProductSlug(product)}`;

    return (
        <article className="flex h-full flex-col rounded-2xl border border-slate-200 dark:border-slate-700/70 bg-white dark:bg-slate-900 p-3 shadow-sm sm:rounded-3xl sm:p-4 transition hover:-translate-y-0.5 hover:shadow-md">
            <Link
                href={productHref}
                data-product-slug={product.storeSlug}
                prefetch={false}
                className="group block"
                aria-label={`Ver ${product.name}`}
            >
                <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                    <StoreImage
                        src={productImage}
                        alt={product.name}
                        fill
                        priority={prioridad}
                        className="object-contain p-2 group-hover:scale-[1.03] sm:p-4"
                        sizes="(max-width: 639px) calc(50vw - 44px), (max-width: 1023px) calc(50vw - 80px), (max-width: 1279px) calc(50vw - 220px), 360px"
                    />
                </div>
            </Link>

            <div className="mt-3 flex flex-1 flex-col sm:mt-4">
                {/* En dos columnas no entran: quedan nombre, precio, stock y compra, como en MercadoLibre. */}
                <div className="hidden flex-wrap gap-2 sm:flex">
                    {product.category?.name ? (
                        <Link
                            href={`/tienda/categoria/${slugify(product.category.name)}`}
                            prefetch={false}
                            className="inline-flex min-h-11 items-center rounded-full border border-slate-200 dark:border-slate-700/70 px-3 text-xs font-medium text-slate-600 dark:text-slate-400 transition hover:border-primary hover:text-primary dark:hover:text-secondary"
                        >
                            {product.category.name}
                        </Link>
                    ) : null}
                    {product.brand?.name ? (
                        <span className="inline-flex min-h-11 items-center rounded-full border border-amber-200 bg-amber-50 px-3 text-xs font-medium text-amber-700">
                            {product.brand.name}
                        </span>
                    ) : null}
                </div>

                <Link
                    href={productHref}
                    data-product-slug={product.storeSlug}
                    prefetch={false}
                    className="text-sm font-medium leading-snug text-slate-950 line-clamp-2 dark:text-slate-50 transition hover:text-primary dark:hover:text-secondary sm:mt-3 sm:text-lg sm:font-semibold sm:line-clamp-none"
                >
                    {product.name}
                </Link>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                    <p className="text-lg font-bold text-slate-950 dark:text-slate-50 sm:text-2xl">
                        ${formatPrice(product.retail_price)}
                    </p>
                    <ProductCondition condition={product.storeCondition} />
                </div>

                {stock > 0 && stock < 10 ? (
                    <p className="mt-2 text-xs font-medium text-amber-700 sm:text-sm">
                        {stock === 1 ? "Última unidad" : `Últimas ${stock} unidades`}
                    </p>
                ) : stock > 0 ? (
                    <p className="mt-2 text-xs text-emerald-700 sm:text-sm">Stock disponible</p>
                ) : (
                    <p className="mt-2 text-xs text-rose-700 sm:text-sm">Sin stock</p>
                )}

                {product.description ? (
                    <div className="hidden sm:block">
                        <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                            {product.description}
                        </p>
                    </div>
                ) : null}

                <div className="mt-auto pt-3 sm:pt-5">
                    <AddToCartButton product={product} storeSlug={product.storeSlug} />
                </div>
            </div>
        </article>
    );
}

export function CatalogResultsFallback() {
    return (
        <section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-6 dark:border-slate-700/70 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-3">
                <div className="space-y-2">
                    <div className="h-4 w-24 animate-pulse rounded-full bg-slate-200" />
                    <div className="h-8 w-52 animate-pulse rounded-full bg-slate-200" />
                </div>
                <div className="h-6 w-20 animate-pulse rounded-full bg-slate-200" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-5 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-3xl border border-slate-200 dark:border-slate-700/70 p-4"
                    >
                        <div className="aspect-square animate-pulse rounded-2xl bg-slate-200" />
                        <div className="mt-4 h-4 w-20 animate-pulse rounded-full bg-slate-200" />
                        <div className="mt-3 h-6 w-4/5 animate-pulse rounded-full bg-slate-200" />
                        <div className="mt-3 h-8 w-32 animate-pulse rounded-full bg-slate-200" />
                        <div className="mt-6 h-11 w-full animate-pulse rounded-full bg-slate-200" />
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
            <section className="rounded-3xl border border-slate-200 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
                <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-50">No pudimos cargar la tienda</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Probá de nuevo en unos instantes.</p>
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
        <section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-6 dark:border-slate-700/70 dark:bg-slate-900">
            <TrackView eventName={products.length ? "view_item_list" : "catalog_no_results"} properties={{
                item_list_id: basePath, result_count: total, page_number: currentPage,
                has_search: !!filters.search, has_filters: !!(filters.categories.length || filters.brands.length || filters.minPrice || filters.maxPrice || filters.sort),
                items: products.map(product => ({ item_id: product.storeSlug, item_name: product.name, price: product.retail_price, quantity: 1 })),
            }} />
            <div className="flex flex-col gap-2 border-b border-slate-100 pb-3 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:pb-5 dark:border-slate-800">
                <div>
                    <p className="hidden text-sm font-semibold uppercase tracking-[0.18em] text-primary dark:text-secondary sm:block">
                        Catalogo
                    </p>
                    <h2 className="text-base font-semibold text-slate-950 sm:mt-2 sm:text-2xl dark:text-slate-50">
                        {title}
                    </h2>
                    <p className="mt-1 text-xs text-slate-600 sm:mt-2 sm:text-sm dark:text-slate-400">
                        {total} resultado{total === 1 ? "" : "s"}
                        {currentPage > 1 ? ` en la pagina ${currentPage}` : ""}.
                    </p>
                </div>
                <p className="hidden text-sm text-slate-500 sm:block dark:text-slate-400">
                    {forcedCategoryName
                        ? `Categoria: ${forcedCategoryName}`
                        : "Retiro en el local o envío a domicilio"}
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
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-5 xl:grid-cols-3">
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
                <div className="mt-6 rounded-3xl border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/70 p-8 text-center">
                    <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        Sin resultados por ahora
                    </p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{emptyMessage}</p>
                    <Link
                        href={basePath}
                        className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-white transition hover:bg-primary/90"
                    >
                        Ver todo el catalogo
                    </Link>
                </div>
            )}
        </section>
    );
}
