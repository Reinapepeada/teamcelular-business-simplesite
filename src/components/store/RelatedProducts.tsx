import { getCatalogFilters, getCatalogPage, normalizeCatalogFilters } from "@/lib/catalog";
import type { VidrieraProduct } from "@/lib/fixbeeCatalog";
import { categoriasHermanas, elegirRelacionados } from "@/lib/storeSuggestions";
import { ProductCard } from "./CatalogResults";

/**
 * Sugerencias al pie de la ficha, como "Productos relacionados" de
 * MercadoLibre: la misma categoría primero y el resto del catálogo después.
 * En mobile es una fila que se desliza; desde sm, una grilla.
 */
export default async function RelatedProducts({ product, slug }: { product: VidrieraProduct; slug: string }) {
    let related: VidrieraProduct[];
    try {
        const filters = normalizeCatalogFilters({});
        const category = product.category?.name;
        const hermanas = category ? categoriasHermanas(category, (await getCatalogFilters()).categories) : [];
        const [same, all, ...siblings] = await Promise.all([
            category ? getCatalogPage(filters, category) : null,
            getCatalogPage(filters),
            ...hermanas.map((name) => getCatalogPage(filters, name)),
        ]);
        const propios = (same?.products ?? []) as VidrieraProduct[];
        const afines = siblings.flatMap((page) => page.products as VidrieraProduct[]);
        // Dos de la categoría y después los afines, para que los afines tengan lugar.
        related = elegirRelacionados(slug, [...propios.slice(0, 2), ...afines, ...propios.slice(2)], all.products as VidrieraProduct[]);
    } catch {
        // Las sugerencias son un extra: si el catálogo falla, la ficha se muestra igual.
        return null;
    }
    if (related.length === 0) return null;

    return (
        <section aria-labelledby="related-products" className="mt-10">
            <h2 id="related-products" className="text-xl font-bold">También te puede interesar</h2>
            <ul className="mt-4 flex snap-x gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:pb-0">
                {related.map((item) => (
                    <li key={item.storeSlug} className="w-[46%] shrink-0 snap-start sm:w-auto">
                        <ProductCard product={item} sizes="(max-width: 639px) 46vw, (max-width: 1279px) 25vw, 293px" />
                    </li>
                ))}
            </ul>
        </section>
    );
}
