/**
 * Cuenta opcional del comprador y avisos de reposición.
 *
 * La sesión vive en una cookie HttpOnly que pone el backend con `Path=/store`:
 * este código nunca la ve ni la guarda. Por eso todo pasa por `/store/*`, que
 * la tienda sirve en su mismo dominio (rewrite de next.config.js), y nada de la
 * cuenta va a localStorage. Comprar como invitado no depende de nada de esto.
 */

import { StoreApiError, storeRequestUrl, parseStoreError } from "./storeApi";
import { FORMA_DE_MAIL } from "./checkoutFlow";

export interface StoreAccount {
    email: string;
    name: string | null;
    phone: string | null;
}

export interface StoreAccountOrder {
    commerce_key: string;
    created_at: string;
    status: string;
    fulfillment_status: string;
    total_amount: number;
    currency: string;
    delivery_mode: "pickup" | "shipping";
    items: string[];
}

async function pedirCuenta<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(storeRequestUrl(path, false), {
        ...init,
        cache: "no-store",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    });
    if (!res.ok) {
        let cuerpo: unknown = null;
        try {
            cuerpo = await res.json();
        } catch {
            // Un 502 del proxy no trae JSON.
        }
        throw parseStoreError(res.status, cuerpo);
    }
    return (res.status === 204 ? undefined : await res.json()) as T;
}

/** La cuenta con sesión, o `null` si no hay sesión (o la cuenta está apagada). */
export const fetchAccount = async (): Promise<StoreAccount | null> => {
    try {
        return await pedirCuenta<StoreAccount>("/store/account/me");
    } catch (error) {
        if (error instanceof StoreApiError && (error.status === 401 || error.status === 404)) return null;
        throw error;
    }
};

export const requestLoginCode = (email: string) =>
    pedirCuenta<{ sent: boolean }>("/store/account/code", { method: "POST", body: JSON.stringify({ email: email.trim() }) });

export const verifyLoginCode = (email: string, code: string) =>
    pedirCuenta<StoreAccount>("/store/account/verify", {
        method: "POST", body: JSON.stringify({ email: email.trim(), code: code.trim() }),
    });

export const updateAccount = (cambios: { name?: string; phone?: string }) =>
    pedirCuenta<StoreAccount>("/store/account/me", { method: "PATCH", body: JSON.stringify(cambios) });

export const logoutAccount = () => pedirCuenta<void>("/store/account/logout", { method: "POST" });

export const fetchAccountOrders = () => pedirCuenta<StoreAccountOrder[]>("/store/account/orders");

/** Con sesión, `email` puede ir vacío: el backend usa el email verificado. */
export const subscribeStockAlert = (slug: string, email?: string) =>
    pedirCuenta<{ subscribed: boolean }>(`/store/products/${encodeURIComponent(slug)}/stock-alerts`, {
        method: "POST", body: JSON.stringify(email ? { email: email.trim() } : {}),
    });

export const errorDeMail = (email: string): string | null => {
    const limpio = email.trim();
    if (!limpio) return "Poné tu mail.";
    return FORMA_DE_MAIL.test(limpio) ? null : "Ese mail no parece válido.";
};

export const errorDeCodigo = (codigo: string): string | null =>
    /^\d{6}$/.test(codigo.trim()) ? null : "El código tiene 6 números.";

/** Mensaje para la persona según el código de error del backend. */
export const mensajeDeCuenta = (error: unknown): string => {
    const code = error instanceof StoreApiError ? error.code : "";
    switch (code) {
        case "INVALID_CODE":
            return "Ese código no sirve: puede estar mal escrito, vencido o ya usado. Pedí uno nuevo si hace falta.";
        case "RATE_LIMIT_EXCEEDED":
            return "Hiciste muchos intentos seguidos. Esperá unos minutos y probá de nuevo.";
        case "EMAIL_UNAVAILABLE":
            return "No pudimos mandar el mail en este momento. Probá de nuevo en un rato.";
        case "TOO_MANY_STOCK_ALERTS":
            return "Ya tenés muchos avisos pendientes con ese mail.";
        case "PRODUCT_IN_STOCK":
            return "¡Ya hay stock! Recargá la página para comprarlo.";
        default:
            return "No pudimos completar el pedido. Probá de nuevo.";
    }
};

/** Estado del pedido en palabras, para Mis pedidos. */
export const estadoDelPedido = (pedido: Pick<StoreAccountOrder, "status" | "fulfillment_status" | "delivery_mode">): string => {
    if (["delivered", "picked_up"].includes(pedido.fulfillment_status)) return "Entregado";
    if (pedido.fulfillment_status === "shipped") return "En camino";
    if (pedido.fulfillment_status === "ready") return pedido.delivery_mode === "pickup" ? "Listo para retirar" : "Listo para despachar";
    switch (pedido.status) {
        case "pending_payment": return "Pago pendiente";
        case "paid":
        case "paid_pending_stock_commit": return "Pagado";
        case "expired": return "Vencido sin pagar";
        case "cancelled": return "Cancelado";
        case "payment_reversed": return "Pago devuelto";
        default: return "En proceso";
    }
};
