import type { Metadata } from "next";

import { buildWebsiteMetadata } from "@/lib/seoMetadata";
import CuentaClient from "./CuentaClient";

/**
 * Cuenta opcional del comprador. **No se indexa**: es privada y depende de la
 * sesión, que vive en una cookie HttpOnly que sólo ve la API de la tienda.
 */
export const metadata: Metadata = buildWebsiteMetadata({
    path: "/cuenta",
    title: "Mi cuenta | Team Celular",
    description: "Entrá con tu mail para ver tus pedidos de la tienda de Team Celular.",
    robots: { index: false, follow: false },
});

export default function Page() {
    return <CuentaClient />;
}
