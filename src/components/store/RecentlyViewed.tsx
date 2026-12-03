"use client";

import { useEffect } from "react";
import Link from "next/link";
import StoreImage from "./StoreImage";
import { useHydrated } from "@/hooks/use-hydrated";
import { leerVistos, sumarVisto, type Visto } from "@/lib/storeSuggestions";

const KEY = "tc-vistos";

const guardados = (): Visto[] => {
    try {
        return leerVistos(localStorage.getItem(KEY));
    } catch {
        return [];
    }
};

/**
 * "Visto recientemente", como en Amazon y MercadoLibre. Vive solo en el
 * navegador: no hay cuenta ni servidor, y no guarda precio para no mostrar uno
 * viejo.
 */
export default function RecentlyViewed({ slug, name, image }: Visto) {
    const hydrated = useHydrated();

    useEffect(() => {
        try {
            localStorage.setItem(KEY, JSON.stringify(sumarVisto(guardados(), { slug, name, image })));
        } catch {
            // Sin almacenamiento (modo privado, cuota llena) no hay historial: no es un error.
        }
    }, [slug, name, image]);

    const otros = hydrated ? guardados().filter((visto) => visto.slug !== slug).slice(0, 6) : [];
    if (otros.length === 0) return null;

    return (
        <section aria-labelledby="recently-viewed" className="mt-10">
            <h2 id="recently-viewed" className="text-xl font-bold">Visto recientemente</h2>
            <ul className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {otros.map((visto) => (
                    <li key={visto.slug} className="w-28 shrink-0 sm:w-36">
                        <Link href={`/tienda/${visto.slug}`} data-product-slug={visto.slug} prefetch={false} className="group block">
                            <span className="relative block aspect-square bg-neutral-100">
                                <StoreImage src={visto.image} alt="" fill className="object-contain" sizes="(max-width: 639px) 112px, 144px" />
                            </span>
                            <span className="mt-2 line-clamp-2 text-sm leading-snug text-slate-950 underline-offset-4 group-hover:underline dark:text-tc-silk">{visto.name}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
