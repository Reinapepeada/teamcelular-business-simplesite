"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useBranchPreference } from "@/hooks/use-branch-preference";
import { track } from "@/lib/analytics/track";
import { measure } from "@/lib/analytics/posthog";
import { lookupQuote, quotableModels } from "@/lib/quoteLookup";
import { PLACA_REVISION_PRICE, formatArsPrice } from "@/lib/repairPrices";
import { SCREEN_BATTERY_TIMING_MESSAGE } from "@/lib/copyStandards";
import {
    BUDGET_FUNNEL_EVENTS,
    BUDGET_WIZARD_STEPS,
    BUDGET_WIZARD_VERSION,
    buildBudgetFunnelPayload,
} from "@/lib/analytics/budgetFunnel";
import { recordLeadInteraction } from "@/lib/analytics/leadInteractions";
import { BranchPreferencePicker } from "@/components/cro/BranchSelector";
import { BRANCHES } from "@/lib/businessProfile";
import {
    branchWhatsappUrl,
    saveBranchPreference,
    type BranchSelectionMethod,
    type BranchSlug,
} from "@/lib/branchPreference";
import { FaCheckCircle, FaExclamationCircle, FaWhatsapp } from "react-icons/fa";

const repairOptions = [
    "Pantalla",
    "Batería",
    "Carga",
    "Placa",
    "Botón",
    "Cámara",
    "Parlante",
    "Micrófono",
    "Software",
    "Otro",
];

// Valores fijos para los eventos de analytics: ya no se preguntan, el
// detalle se completa en la conversacion de WhatsApp.
const DEFAULT_URGENCY = "esta_semana";
const DEFAULT_CONTACT_CHANNEL = "whatsapp";
const UNKNOWN = "sin especificar";

export default function RepairsForm() {
    const [model, setModel] = useState("");
    const [repairTypes, setRepairTypes] = useState<string[]>([]);
    const rememberedBranch = useBranchPreference();
    const [selectedBranch, setPreferredBranch] = useState<BranchSlug | "">("");
    const preferredBranch = selectedBranch || rememberedBranch;
    const [errorMessage, setErrorMessage] = useState("");
    const leadAttemptId = useRef("");

    const repairTypeLabel = repairTypes.join(", ");
    const modelValue = model.trim() || UNKNOWN;
    const brandValue = model.trim().split(/\s+/)[0] || UNKNOWN;

    const startedRef = useRef(false);
    const submittedRef = useRef(false);
    const startedAt = useRef(0);
    const abandonmentSent = useRef(false);

    useEffect(() => {
        startedAt.current = Date.now();
        leadAttemptId.current = typeof window.crypto?.randomUUID === "function"
            ? window.crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

        track(
            BUDGET_FUNNEL_EVENTS.wizardViewed,
            buildBudgetFunnelPayload({ extra: { wizard_source: `budget_wizard_${BUDGET_WIZARD_VERSION}` } }),
        );

        const abandon = () => {
            if (startedRef.current && !submittedRef.current && !abandonmentSent.current) {
                abandonmentSent.current = true;
                track(
                    BUDGET_FUNNEL_EVENTS.abandoned,
                    buildBudgetFunnelPayload({ extra: { duration_ms: Date.now() - startedAt.current } }),
                );
            }
        };
        window.addEventListener("pagehide", abandon);
        return () => { window.removeEventListener("pagehide", abandon); abandon(); };
    }, []);

    function markStarted() {
        if (startedRef.current) return;
        startedRef.current = true;
        track(BUDGET_FUNNEL_EVENTS.stepViewed, buildBudgetFunnelPayload({}));
    }

    function toggleRepairType(option: string) {
        markStarted();
        setRepairTypes((current) =>
            current.includes(option) ? current.filter((item) => item !== option) : [...current, option],
        );
        setErrorMessage("");
    }

    function selectBranch(slug: BranchSlug, method: BranchSelectionMethod) {
        measure("branch_preference_selected", { preferred_branch: slug, selection_method: method });
        markStarted();
        setPreferredBranch(slug);
        saveBranchPreference(slug, method);
        setErrorMessage("");
    }

    // Sin sucursal elegida, cada boton de envio ya nombra una: elegir y enviar es
    // un solo toque. Antes el aviso "Elegí la sucursal" frenaba sobre todo en mobile.
    function handleSend(branch: BranchSlug) {
        if (repairTypes.length === 0) {
            measure("budget_validation_error", { field_name: "repair_type", form_name: "repair_budget_wizard" });
            setErrorMessage("Tocá qué le pasa al celular.");
            return;
        }
        if (branch !== preferredBranch) selectBranch(branch, "manual");

        // ponytail: el backend de leads no esta operativo; el mensaje va armado
        // directo a WhatsApp. Si vuelve, recuperar el POST a /api/repair-lead.
        const message = [
            "Hola Team Celular, quiero un presupuesto.",
            `Falla: ${repairTypeLabel}`,
            `Modelo: ${modelValue}`,
        ].join("\n");
        const destination = branchWhatsappUrl(branch, message);
        const step = BUDGET_WIZARD_STEPS[0];
        submittedRef.current = true;

        // recordLeadInteraction ya manda lead_form_submit a GA4; un track() aca
        // lo duplicaba y el key event contaba cada envio dos veces.
        if (typeof window.clarity === "function") window.clarity("event", BUDGET_FUNNEL_EVENTS.submit);

        recordLeadInteraction({
            eventName: "lead_form_submit",
            ctaName: "budget_wizard_submit",
            ctaLocation: "presupuesto_reparacion_wizard",
            ctaVariant: "whatsapp",
            destination,
            leadAttemptId: leadAttemptId.current,
            formName: "repair_budget_wizard",
            formLocation: "presupuesto_reparacion",
            formVersion: BUDGET_WIZARD_VERSION,
            preferredBranch: branch,
            stepIndex: 1,
            stepId: step.id,
            stepLabel: step.label,
            totalSteps: BUDGET_WIZARD_STEPS.length,
            brand: brandValue,
            model: modelValue,
            repairType: repairTypeLabel,
            urgency: DEFAULT_URGENCY,
            contactChannel: DEFAULT_CONTACT_CHANNEL,
            contact: "",
            description: "",
        });

        window.location.assign(destination);
    }

    return (
        <div className="space-y-6">
            <fieldset className="space-y-3">
                <legend className="text-base font-semibold text-tc-charcoal dark:text-tc-silk">
                    ¿Qué le pasa a tu celular?
                </legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                    {repairOptions.map((option) => {
                        const selected = repairTypes.includes(option);

                        return (
                            <button
                                key={option}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => toggleRepairType(option)}
                                className={`flex min-h-11 items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                                    selected
                                        ? "border-tc-action bg-tc-action/10 text-tc-link-ink dark:text-tc-link"
                                        : "border-tc-mist bg-tc-paper text-tc-graphite hover:border-tc-action/40 hover:bg-tc-action/5 dark:border-tc-graphite dark:bg-tc-charcoal dark:text-tc-ash"
                                }`}
                            >
                                <span>{option}</span>
                                {selected ? <FaCheckCircle aria-hidden /> : null}
                            </button>
                        );
                    })}
                </div>
            </fieldset>

            <label className="block space-y-2 text-base font-semibold text-tc-charcoal dark:text-tc-silk">
                <span>
                    ¿Qué modelo es?{" "}
                    <span className="text-sm font-normal text-tc-graphite dark:text-tc-ash">(si no sabés, dejalo vacío)</span>
                </span>
                <input
                    type="text"
                    value={model}
                    onFocus={markStarted}
                    onChange={(event) => setModel(event.target.value)}
                    list="modelos-con-precio"
                    placeholder="Ej: iPhone 13, Galaxy A54, Moto G54"
                    className="bg-tc-charcoal w-full rounded-[28px] px-4 py-3 text-base font-normal text-tc-charcoal outline-none transition placeholder:text-tc-ash focus:border-tc-action focus:ring-4 focus:ring-tc-action/10 dark:text-tc-silk dark:placeholder:text-tc-ash"
                />
            </label>
            <datalist id="modelos-con-precio">
                {quotableModels().map((name) => (
                    <option key={name} value={name} />
                ))}
            </datalist>

            <details className="text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                <summary className="min-h-11 cursor-pointer py-2 font-medium text-tc-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-action dark:text-tc-silk">
                    ¿Dónde encuentro el modelo?
                </summary>
                <ul className="list-disc space-y-2 pl-5">
                    <li>
                        <strong>iPhone:</strong> Configuración o Ajustes → General → Información → Nombre del modelo.{' '}
                        <a className="underline underline-offset-2" href="https://support.apple.com/es-lamr/guide/iphone/iph3dd5fc7e/ios" target="_blank" rel="noopener noreferrer">Ayuda de Apple<span className="sr-only"> (abre otra pestaña)</span></a>.
                    </li>
                    <li>
                        <strong>Samsung Galaxy:</strong> Ajustes → Acerca del teléfono → Número de modelo.{' '}
                        <a className="underline underline-offset-2" href="https://www.samsung.com/ar/support/mobile-devices/how-to-find-phones-model-number-serial-number-or-imei-number/" target="_blank" rel="noopener noreferrer">Ayuda de Samsung<span className="sr-only"> (abre otra pestaña)</span></a>.
                    </li>
                    <li>
                        <strong>Motorola:</strong> Ajustes o Configuración → Acerca del teléfono → Modelo. En algunos equipos está dentro de Detalles del dispositivo.{' '}
                        <a className="underline underline-offset-2" href="https://es-latam.support.motorola.com/app/answers/detail/a_id/108462/" target="_blank" rel="noopener noreferrer">Ayuda de Motorola<span className="sr-only"> (abre otra pestaña)</span></a>.
                    </li>
                </ul>
                <p className="mt-3">Copiá solo el modelo, sin IMEI, número de serie ni contraseñas. Si el equipo no enciende o no lo encontrás, podés dejar el campo vacío y consultarnos igual.</p>
            </details>

            <QuoteEstimate model={model} repairTypes={repairTypes} />

            {/* Sin sede guardada, los botones de envío por sede ya hacen de selector. */}
            {preferredBranch ? <BranchPreferencePicker value={preferredBranch} onChange={selectBranch} /> : null}

            {errorMessage ? (
                <p
                    role="alert"
                    className="inline-flex items-center gap-2 rounded-xl border border-tc-danger bg-tc-danger-soft px-4 py-2 text-sm font-medium text-tc-danger-ink dark:border-tc-danger-ink/60 dark:bg-tc-danger-ink/40 dark:text-tc-danger"
                >
                    <FaExclamationCircle aria-hidden />
                    {errorMessage}
                </p>
            ) : null}

            {preferredBranch ? (
                <button
                    type="button"
                    onClick={() => handleSend(preferredBranch)}
                    aria-describedby="budget-whatsapp-next-step"
                    className="tc-btn tc-btn-primary w-full sm:w-auto"
                >
                    <FaWhatsapp aria-hidden />
                    Pedir presupuesto por WhatsApp
                </button>
            ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                    {BRANCHES.map((branch) => (
                        <button
                            key={branch.slug}
                            type="button"
                            onClick={() => handleSend(branch.slug)}
                            aria-describedby="budget-whatsapp-next-step"
                            className="tc-btn tc-btn-primary w-full"
                        >
                            <FaWhatsapp aria-hidden />
                            Pedir presupuesto en {branch.shortName}
                        </button>
                    ))}
                </div>
            )}

            <p id="budget-whatsapp-next-step" className="text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                Se abre WhatsApp con los datos que completaste. Revisá el mensaje y envialo para iniciar la consulta.
            </p>

            <p className="text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                La consulta por WhatsApp es gratis. La revisión técnica tiene costo; te informamos el importe antes de ingresar el equipo.
            </p>

            <p className="text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                Te respondemos en hasta 2 horas hábiles. El precio final se confirma antes de tocar el equipo.
            </p>
        </div>
    );
}

/**
 * Precio de referencia antes de ir a WhatsApp. El SERP de "presupuesto" lo
 * ganan cotizadores que devuelven un numero en el momento.
 */
function QuoteEstimate({ model, repairTypes }: { model: string; repairTypes: string[] }) {
    const isPlaca = repairTypes.includes("Placa");
    const quote = isPlaca ? null : lookupQuote("", model, repairTypes);
    const visible = isPlaca || quote !== null;
    const quoteMeasured = useRef(false);

    // Mide si quien abandona vio un precio, una vez por visita. Ni falla, ni
    // modelo, ni precio: el contrato de PostHog no admite respuestas del formulario.
    useEffect(() => {
        if (!visible || quoteMeasured.current) return;
        quoteMeasured.current = true;
        measure("budget_quote_shown", { form_name: "repair_budget_wizard" });
    }, [visible]);

    if (isPlaca) return <PlacaConditions />;
    if (!quote) return null;

    const price =
        quote.precision === "exact"
            ? formatArsPrice(quote.from)
            : `${formatArsPrice(quote.from)} a ${formatArsPrice(quote.to)}`;

    return (
        <div className="rounded-2xl border border-tc-action/30 bg-tc-action/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-tc-link-ink dark:text-tc-link">Precio de referencia</p>
            <p className="mt-1 text-sm text-tc-graphite dark:text-tc-ash">{quote.label}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-tc-charcoal dark:text-tc-silk">{price}</p>
            <p className="mt-2 text-xs leading-5 text-tc-graphite dark:text-tc-ash">
                {quote.precision === "exact"
                    ? `${SCREEN_BATTERY_TIMING_MESSAGE} Cobertura informada en el presupuesto.`
                    : "Es un rango por gama, no un valor cerrado."}
            </p>
        </div>
    );
}

/** Placa no tiene precio de lista: lo que hay que saber antes de ir a WhatsApp son las condiciones. */
function PlacaConditions() {
    return (
        <div className="rounded-2xl border border-tc-action/30 bg-tc-action/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-tc-link-ink dark:text-tc-link">Revisión de placa</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-tc-charcoal dark:text-tc-silk">
                {formatArsPrice(PLACA_REVISION_PRICE)}
            </p>
            <p className="mt-2 text-xs leading-5 text-tc-graphite dark:text-tc-ash">
                La revisión se cobra aunque no se repare y se descuenta si aceptás el arreglo. Informe en hasta 72 horas hábiles. Si el arreglo es de un chip,
                lleva semanas y te pasamos precio y plazo antes de empezar.{" "}
                <Link href="/reparaciones/reparacion-placa-caba" className="tc-link underline">
                    Ver condiciones
                </Link>
            </p>
        </div>
    );
}
