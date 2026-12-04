"use client";

import { Plus } from "lucide-react";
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
    const disabled = inCart >= stock;
    const label = stock <= 0 ? "Sin stock"
        : disabled ? "En tu carrito"
        : inCart > 0 ? "Agregar otro"
        : "Agregar al carrito";

    return (
        <>
            <button
                type="button"
                onClick={() => {
                    addToCart(product, null, 1, storeSlug);
                    openCart();
                }}
                disabled={disabled}
                aria-label={`${label}: ${product.name}`}
                className="inline-flex min-h-11 items-center gap-1.5 text-left text-sm font-medium text-tc-link-ink underline-offset-4 enabled:hover:underline disabled:text-tc-graphite dark:text-tc-link dark:disabled:text-tc-ash"
            >
                {!disabled && <Plus size={16} aria-hidden="true" className="shrink-0" />}
                {label}
            </button>
            <span role="status" aria-live="polite" className="block text-xs text-tc-graphite dark:text-tc-ash">
                {inCart > 0 ? `${inCart} en tu carrito` : ""}
            </span>
        </>
    );
}
