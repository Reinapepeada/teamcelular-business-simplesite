"use client";

import type { RefObject } from "react";
import { BsBag } from "react-icons/bs";
import useCartStore from "@/store/cartStore";
import { totalesDelCarrito } from "@/lib/totalesDelCarrito";

export default function StoreCartButton({ triggerRef, loading = false }: {
    triggerRef?: RefObject<HTMLButtonElement | null>;
    loading?: boolean;
}) {
    const { cart, open, openCart } = useCartStore();
    const { unidades } = totalesDelCarrito(cart);
    // Vacío queda solo el ícono, para no tapar productos.
    const vacio = !loading && unidades === 0;
    return (
        <button
            ref={triggerRef}
            type="button"
            onClick={openCart}
            disabled={loading}
            aria-busy={loading || undefined}
            aria-expanded={open}
            aria-controls={open ? "store-cart-sheet" : undefined}
            aria-haspopup="dialog"
            aria-label={loading ? "Preparando carrito…" : `Abrir carrito, ${unidades} artículo${unidades === 1 ? "" : "s"}`}
            className={`tc-store-cart-launcher fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-tc-canvas text-sm font-semibold text-tc-paper shadow-xl ring-1 ring-tc-paper/10 transition hover:bg-tc-smoke ${vacio ? "h-12 w-12 justify-center" : "min-h-14 pl-5 pr-2"}`}
        >
            <BsBag aria-hidden="true" className="h-5 w-5" />
            {vacio ? null : <>
                <span className="tc-cart-label">{loading ? "Preparando…" : "Carrito"}</span>
                <span className="tc-cart-count inline-flex min-h-10 min-w-10 items-center justify-center rounded-full bg-tc-action px-2 text-xs font-bold" data-empty={unidades === 0 || undefined}>{unidades}</span>
            </>}
        </button>
    );
}
