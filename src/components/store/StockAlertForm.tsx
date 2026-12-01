"use client";

import { useEffect, useState } from "react";
import { BsBell, BsCheckCircle } from "react-icons/bs";
import { Campo, propsDeCampo } from "@/components/store/checkout/Campo";
import { track } from "@/lib/analytics/track";
import { errorDeMail, fetchAccount, mensajeDeCuenta, subscribeStockAlert } from "@/lib/storeAccount";

/**
 * "Avisame cuando haya stock". Con sesión de cuenta alcanza un toque: el
 * backend usa el email verificado. Se avisa una sola vez y no reserva stock.
 */
export default function StockAlertForm({ slug, productName }: { slug: string; productName: string }) {
    const [email, setEmail] = useState("");
    const [cuentaEmail, setCuentaEmail] = useState<string | null>(null);
    const [error, setError] = useState<string | undefined>();
    const [estado, setEstado] = useState<"idle" | "enviando" | "listo">("idle");

    useEffect(() => {
        let vivo = true;
        fetchAccount().then(cuenta => { if (vivo && cuenta) setCuentaEmail(cuenta.email); }).catch(() => undefined);
        return () => { vivo = false; };
    }, []);

    const enviar = async (event: React.FormEvent) => {
        event.preventDefault();
        const mail = cuentaEmail ?? email;
        const problema = cuentaEmail ? null : errorDeMail(email);
        setError(problema ?? undefined);
        if (problema) return;
        setEstado("enviando");
        try {
            await subscribeStockAlert(slug, cuentaEmail ? undefined : mail);
            track("stock_alert_submit", { item_id: slug, item_name: productName });
            setEmail(mail);
            setEstado("listo");
        } catch (causa) {
            setError(mensajeDeCuenta(causa));
            setEstado("idle");
        }
    };

    if (estado === "listo") {
        return (
            <div id="aviso-stock" role="status" className="tc-card flex scroll-mt-24 items-start gap-3 p-4 text-sm">
                <BsCheckCircle aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <p>
                    Listo. Te escribimos a <strong className="font-semibold">{cuentaEmail ?? email}</strong> cuando
                    vuelva a haber stock. Te avisamos una sola vez.
                </p>
            </div>
        );
    }

    return (
        <form id="aviso-stock" onSubmit={enviar} noValidate className="tc-card scroll-mt-24 space-y-3 p-4" aria-labelledby="aviso-stock-titulo">
            <p id="aviso-stock-titulo" className="flex items-center gap-2 font-semibold">
                <BsBell aria-hidden className="h-4 w-4" /> Avisame cuando haya stock
            </p>
            {cuentaEmail ? (
                <p className="text-sm text-slate-300">Te escribimos a {cuentaEmail}.</p>
            ) : (
                <Campo id="aviso-stock-email" label="Tu mail" error={error}>
                    <input
                        {...propsDeCampo("aviso-stock-email", error)}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </Campo>
            )}
            {cuentaEmail && error && <p className="text-xs text-red-400">{error}</p>}
            <button type="submit" disabled={estado === "enviando"} className="tc-btn tc-btn-primary h-11 w-full disabled:opacity-60">
                {estado === "enviando" ? "Anotando…" : "Avisarme"}
            </button>
            <p className="text-xs text-slate-400">Un solo mail cuando vuelva. No reservamos stock ni te sumamos a promociones.</p>
        </form>
    );
}
