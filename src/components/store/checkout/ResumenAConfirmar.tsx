import type React from "react";

import { PROVINCIAS } from "@/lib/provincias";
import { resumenParaConfirmar, vencimientoReserva } from "@/lib/resumenDelPedido";
import type { StoreOrder } from "@/lib/storeApi";

import { pesos, tarjeta } from "./estilo";

/**
 * El resumen que se confirma antes de pagar.
 *
 * Tonto a propósito: qué mostrar lo decide `resumenParaConfirmar`, que sí está
 * probado. Acá solo se dibuja.
 */
export function ResumenAConfirmar({
    pedido,
    estimadoDeProductos,
    condiciones,
    estimadoDeEnvio,
    enviando,
    fallo,
    onPagar,
    onActualizar,
    retiro,
    entregaConfirmada,
    onVolver,
}: {
    pedido: StoreOrder;
    condiciones: React.ReactNode;
    estimadoDeProductos: number;
    estimadoDeEnvio: number;
    enviando: boolean;
    fallo: string | null;
    onPagar: () => void;
    onActualizar: () => void;
    retiro: React.ReactNode;
    entregaConfirmada: boolean;
    onVolver: () => void;
}) {
    const r = resumenParaConfirmar(pedido, estimadoDeProductos, estimadoDeEnvio);

    return (
        <div className="mt-4 flex flex-col gap-3">
            <section className={tarjeta}>
                <h3 className="text-sm font-semibold">Productos</h3>
                <ul className="mt-2 space-y-1 text-sm">{pedido.items?.map(item => (
                    <li key={item.product_id} className="flex justify-between gap-3">
                        <span className="min-w-0">{item.current_product_name || `Producto ${item.product_id}`} <span className="text-tc-graphite dark:text-tc-ash">· {item.quantity} × {pesos(item.unit_price, pedido.currency)}</span></span>
                    </li>
                ))}</ul>
                <div className="mt-3 text-sm">{condiciones}</div>
            </section>
            <section className={`${tarjeta} grid gap-3 text-sm sm:grid-cols-2`}>
                <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-tc-graphite dark:text-tc-ash">Contacto</h3>
                    <p className="mt-1 break-words">{pedido.customer_name} · {pedido.customer_email} {pedido.customer_phone}</p>
                </div>
                <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-tc-graphite dark:text-tc-ash">Entrega</h3>
                    <p className="mt-1">{pedido.shipping === null ? "Retiro en el local" : pedido.shipping
                        ? [pedido.shipping.street, pedido.shipping.extra, pedido.shipping.city,
                            PROVINCIAS.find(([codigo]) => codigo === pedido.shipping?.province)?.[1] ?? pedido.shipping.province,
                            pedido.shipping.postal_code && "CP " + pedido.shipping.postal_code].filter(Boolean).join(" · ")
                        : "No pudimos obtener la entrega del pedido. Escribinos para confirmarla."}</p>
                    {pedido.shipping === null && retiro}
                </div>
            </section>
            <p className="text-xs text-tc-graphite dark:text-tc-ash">Estos son los datos guardados en tu pedido. Si necesitás cambiarlos, escribinos antes de pagar.</p>
            {r.precioCambio && (
                <p className="rounded-lg bg-tc-warning-soft px-3 py-2 text-sm text-tc-warning-ink dark:bg-tc-warning/10 dark:text-tc-warning">
                    Los importes cambiaron respecto de la revisión. Confirmá el envío y el total antes de pagar.
                </p>
            )}

            <dl className="rounded-2xl border border-tc-mist bg-tc-silk p-4 text-sm dark:border-tc-graphite/70 dark:bg-tc-smoke/70">
                <div className="flex justify-between gap-4">
                    <dt className="text-tc-graphite dark:text-tc-ash">Productos</dt>
                    <dd className="font-medium">{r.subtotal === null ? "Por confirmar" : pesos(r.subtotal, r.moneda)}</dd>
                </div>
                {r.hayEnvio && (
                    <div className="mt-2 flex justify-between gap-4">
                        <dt className="text-tc-graphite dark:text-tc-ash">Envío</dt>
                        <dd className="font-medium">{r.envio === null ? "Por confirmar" : pesos(r.envio, r.moneda)}</dd>
                    </div>
                )}
                <div className="mt-3 flex justify-between gap-4 border-t border-tc-mist pt-3 dark:border-tc-graphite/70">
                    <dt className="font-semibold text-tc-charcoal dark:text-tc-silk">Total</dt>
                    <dd className="text-lg font-bold text-tc-canvas dark:text-tc-silk">
                        {r.total === null ? "Por confirmar" : pesos(r.total, r.moneda)}
                    </dd>
                </div>
            </dl>

            <p className="text-xs text-tc-graphite dark:text-tc-ash">
                Tu pedido {pedido.commerce_key} ya quedó reservado. Si salís de acá,
                lo podés retomar desde el carrito. {vencimientoReserva(pedido) && `Reservado hasta ${vencimientoReserva(pedido)}.`}
            </p>

            {fallo && (
                <p className="rounded-lg bg-tc-danger-soft px-3 py-2 text-sm text-tc-danger-ink dark:bg-tc-danger/10 dark:text-tc-danger">
                    {fallo}
                </p>
            )}

            {!r.importesConfirmados && <div role="alert" className="text-sm">
                <p>No pudimos confirmar los importes del pedido. Actualizá este mismo pedido antes de pagar. Tu carrito y tu reserva se conservan.</p>
                <button type="button" disabled={enviando} onClick={onActualizar} className="min-h-11 underline">Actualizar pedido</button>
            </div>}
            <button
                type="button"
                onClick={onPagar}
                disabled={enviando || !r.importesConfirmados || !entregaConfirmada || !pedido.customer_name || !pedido.customer_email || pedido.shipping === undefined || !pedido.items?.length}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-tc-action px-5 text-sm font-semibold text-tc-paper transition hover:bg-tc-action-hover disabled:opacity-50"
            >
                {enviando ? "Abriendo el pago…" : "Ir a pagar"}
            </button>
            <button
                type="button"
                onClick={onVolver}
                disabled={enviando}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-tc-line px-5 text-sm font-medium text-tc-graphite transition hover:border-tc-steel disabled:opacity-50 dark:border-tc-graphite dark:text-tc-ash"
            >
                Volver
            </button>
        </div>
    );
}
