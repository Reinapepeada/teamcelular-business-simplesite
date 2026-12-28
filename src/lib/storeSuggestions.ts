import type { VidrieraProduct } from "./fixbeeCatalog";

const tieneStock = (product: VidrieraProduct) => product.variants.some((variant) => variant.stock > 0);

const ENERGIA = /power ?bank|cargador/i;

/** Power banks y cargadores se sugieren entre sí; los portátiles primero. */
export function categoriasHermanas(categoria: string, publicadas: string[]): string[] {
    if (!ENERGIA.test(categoria)) return [];
    const portatil = (name: string) => Number(/power ?bank|port[aá]til/i.test(name));
    return publicadas.filter((name) => name !== categoria && ENERGIA.test(name)).sort((a, b) => portatil(b) - portatil(a));
}

/**
 * Qué sugerir al pie de una ficha: primero la misma categoría y después el
 * resto del catálogo, con lo que tiene stock antes que lo agotado. Nunca
 * sugiere el producto que se está viendo ni repite uno.
 */
export function elegirRelacionados(
    slugActual: string,
    mismaCategoria: VidrieraProduct[],
    resto: VidrieraProduct[],
    max = 4,
): VidrieraProduct[] {
    const vistos = new Set([slugActual]);
    const candidatos = [...mismaCategoria, ...resto].filter((product) => {
        if (!product.storeSlug || vistos.has(product.storeSlug)) return false;
        vistos.add(product.storeSlug);
        return true;
    });
    // sort es estable: dentro de cada grupo queda primero la misma categoría.
    return candidatos.sort((a, b) => Number(tieneStock(b)) - Number(tieneStock(a))).slice(0, max);
}

/** Un producto visto, tal como se guarda en el navegador. Sin precio: quedaría viejo. */
export type Visto = { slug: string; name: string; image: string };

const esVisto = (value: unknown): value is Visto => {
    const v = value as Visto;
    return !!v && typeof v === "object"
        && typeof v.slug === "string" && /^[a-z0-9-]{1,200}$/.test(v.slug)
        && typeof v.name === "string" && v.name.length > 0 && v.name.length <= 200
        && typeof v.image === "string" && /^(\/(?!\/)|https:\/\/)/.test(v.image);
};

/** Lee lo guardado sin confiar en su forma: lo escribe el navegador y cualquiera puede editarlo. */
export function leerVistos(crudo: string | null): Visto[] {
    try {
        const lista: unknown = JSON.parse(crudo || "[]");
        return Array.isArray(lista) ? lista.filter(esVisto) : [];
    } catch {
        return [];
    }
}

/** El producto actual pasa al frente, sin duplicados y con tope. */
export function sumarVisto(lista: Visto[], actual: Visto, max = 8): Visto[] {
    return [actual, ...lista.filter((visto) => visto.slug !== actual.slug)].slice(0, max);
}
