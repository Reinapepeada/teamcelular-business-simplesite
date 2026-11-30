"use client";

import useCartStore from "@/store/cartStore";
import type { Product } from "@/app/tienda/product";
import { claveDeCarrito } from "@/lib/cartKey";

interface AddToCartButtonProps {
    product: Product;
    /**
     * El slug del producto EN EL BACKEND de Fixbee, que es lo único que entiende
     * el checkout: el catálogo público no expone ids.
     *
     * Opcional mientras el catálogo siga leyéndose del backend viejo, que no lo
     * conoce. Sin él el producto entra al carrito igual —se puede mirar, sumar y
     * consultar por WhatsApp— pero el checkout lo va a listar como "volvé a
     * agregarlo" en vez de venderlo: es preferible a mandarlo y recibir un error
     * sobre un producto que está publicado y con stock.
     */
    storeSlug?: string | null;
}

export default function AddToCartButton({ product, storeSlug = null }: AddToCartButtonProps) {
    const addToCart = useCartStore((state) => state.addToCart);
    const openCart = useCartStore((state) => state.openCart);
    const key = claveDeCarrito(product.id, null, storeSlug);
    const inCart = useCartStore((state) => state.cart.find(item => item.cartKey === key)?.quantity ?? 0);
    const stock = product.variants.reduce((sum, variant) => sum + variant.stock, 0);

    return (
        <>
        <button
            type="button"
            onClick={() => {
                addToCart(product, null, 1, storeSlug);
                openCart();
            }}
            disabled={inCart >= stock}
            aria-label={`Agregar al carrito: ${product.name}`}
            className="tc-btn tc-btn-primary w-full !text-[15px] disabled:opacity-50 max-sm:!px-2 max-sm:!text-[13px]"
        >
            {stock <= 0 ? "Sin stock" : inCart >= stock ? "En tu carrito" : inCart > 0 ? "Agregar otro" : <span>Agregar<span className="max-sm:hidden"> al carrito</span></span>}
        </button>
        <span role="status" aria-live="polite" className="mt-2 block text-xs text-emerald-400 dark:text-emerald-300">
            {inCart > 0 ? `${inCart} en tu carrito` : ""}
        </span>
        </>
    );
}
