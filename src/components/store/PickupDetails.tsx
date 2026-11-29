import type { PickupState } from "@/lib/pickupPoint";
import { useEffect } from "react";
import { measure } from "@/lib/analytics/posthog";

export function PickupDetails({ state, retry, existingOrder = false, chooseShipping, contactHref, step }: {
    state: PickupState;
    retry: () => void;
    existingOrder?: boolean;
    chooseShipping?: () => void;
    contactHref?: string;
    step?: "cart" | "details" | "review";
}) {
    const point = "point" in state ? state.point : null;
    useEffect(() => {
        if (step && state.status !== "loading" && state.status !== "ready") {
            measure("checkout_error", { step_id: step, shipping_tier: "pickup", error_code: `pickup_${state.status}` });
        }
    }, [step, state.status]);
    return <div className="mt-2 text-xs leading-5" aria-live="polite" data-pickup-details>
        {point && <p>{[point.name, point.address, point.hours].filter(Boolean).join(" · ")}</p>}
        {state.status === "loading" && <p>Consultando dirección y horario de retiro…</p>}
        {state.status === "incomplete" && <p>El local todavía no informó {state.missing.join(" y ")}. {existingOrder ? "Confirmalo con la tienda antes de acercarte." : "Necesitamos confirmarlo antes de pagar un retiro."}</p>}
        {state.status === "unavailable" && <p>La tienda todavía no tiene un punto de retiro confirmado.</p>}
        {state.status === "error" && <p>No pudimos consultar la dirección y el horario de retiro. Puede ser una falla temporal.</p>}
        {state.status !== "loading" && state.status !== "ready" && <>
            {existingOrder && <p>Reintentá la consulta o escribinos con el número de pedido para confirmar el retiro.</p>}
            <div className="flex flex-wrap items-center gap-x-4">
                {chooseShipping && <button type="button" onClick={chooseShipping} className="min-h-11 font-semibold underline">Calcular envío a domicilio</button>}
                {contactHref && <a href={contactHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline">Consultar retiro por WhatsApp</a>}
                <button type="button" onClick={retry} className="min-h-11 underline">Reintentar datos de retiro</button>
            </div>
        </>}
    </div>;
}
