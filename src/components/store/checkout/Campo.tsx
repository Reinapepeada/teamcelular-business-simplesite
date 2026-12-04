import type React from "react";

/**
 * Un campo con su error enganchado: el lector de pantalla anuncia el error al
 * entrar al campo, no solo quien lo ve en rojo.
 */
export function Campo({
    id,
    label,
    error,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div data-checkout-field className="scroll-my-3">
            <label className="text-sm font-medium" htmlFor={id}>{label}</label>
            {children}
            {error && (
                <p id={`${id}-error`} className="mt-1 text-xs text-tc-danger-ink dark:text-tc-danger">
                    {error}
                </p>
            )}
        </div>
    );
}

// 16 px en el celular: con menos, Safari hace zoom al tocar el campo y el
// comprador pierde de vista el formulario.
export const propsDeCampo = (id: string, error?: string) => ({
    id,
    className:
        "w-full rounded-lg border border-tc-line px-3 py-2 text-base sm:text-sm dark:border-tc-graphite dark:bg-tc-charcoal",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
});
