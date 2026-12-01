"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BsBoxSeam, BsEnvelope, BsPerson } from "react-icons/bs";
import { Campo, propsDeCampo } from "@/components/store/checkout/Campo";
import { track } from "@/lib/analytics/track";
import { enlaceDelPedido } from "@/lib/vueltaDelPago";
import {
    errorDeCodigo, errorDeMail, estadoDelPedido, fetchAccount, fetchAccountOrders, logoutAccount,
    mensajeDeCuenta, requestLoginCode, updateAccount, verifyLoginCode,
    type StoreAccount, type StoreAccountOrder,
} from "@/lib/storeAccount";

const precio = (valor: number) => new Intl.NumberFormat("es-AR").format(valor);
const fecha = (iso: string) => new Intl.DateTimeFormat("es-AR", { dateStyle: "medium" }).format(new Date(iso));

/**
 * Entrar y crear la cuenta son el mismo paso: mail, código de 6 números y
 * listo. Sin contraseñas que recordar ni que se puedan filtrar.
 */
export default function CuentaClient() {
    const [cuenta, setCuenta] = useState<StoreAccount | null | undefined>(undefined);
    const [caido, setCaido] = useState(false);

    useEffect(() => {
        fetchAccount().then(setCuenta).catch(() => { setCuenta(null); setCaido(true); });
    }, []);

    return (
        <main className="mx-auto w-full max-w-2xl px-4 pb-20 pt-28 sm:pt-32">
            <h1 className="mb-2 text-3xl font-semibold">Mi cuenta</h1>
            {cuenta === undefined ? (
                <p className="text-slate-400" role="status">Cargando…</p>
            ) : cuenta ? (
                <Panel cuenta={cuenta} onCuenta={setCuenta} />
            ) : (
                <Ingreso onCuenta={setCuenta} caido={caido} />
            )}
        </main>
    );
}

function Ingreso({ onCuenta, caido }: { onCuenta: (c: StoreAccount) => void; caido: boolean }) {
    const [paso, setPaso] = useState<"mail" | "codigo">("mail");
    const [email, setEmail] = useState("");
    const [codigo, setCodigo] = useState("");
    const [error, setError] = useState<string | undefined>(caido ? "No pudimos conectar con la tienda. Probá de nuevo en un rato." : undefined);
    const [enviando, setEnviando] = useState(false);
    const codigoRef = useRef<HTMLInputElement>(null);

    useEffect(() => { if (paso === "codigo") codigoRef.current?.focus(); }, [paso]);

    const pedirCodigo = async (event?: React.FormEvent) => {
        event?.preventDefault();
        const problema = errorDeMail(email);
        setError(problema ?? undefined);
        if (problema) return;
        setEnviando(true);
        try {
            await requestLoginCode(email);
            track("account_code_request");
            setCodigo("");
            setPaso("codigo");
        } catch (causa) {
            setError(mensajeDeCuenta(causa));
        } finally {
            setEnviando(false);
        }
    };

    const entrar = async (event: React.FormEvent) => {
        event.preventDefault();
        const problema = errorDeCodigo(codigo);
        setError(problema ?? undefined);
        if (problema) return;
        setEnviando(true);
        try {
            const cuenta = await verifyLoginCode(email, codigo);
            track("account_login");
            onCuenta(cuenta);
        } catch (causa) {
            setError(mensajeDeCuenta(causa));
        } finally {
            setEnviando(false);
        }
    };

    if (paso === "codigo") {
        return (
            <form onSubmit={entrar} noValidate className="tc-card mt-6 space-y-4 p-6">
                <p className="flex items-start gap-2 text-sm text-slate-300">
                    <BsEnvelope aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>Te mandamos un código a <strong className="font-semibold text-white">{email.trim()}</strong>. Vence en 10 minutos. Si no llega, mirá en spam.</span>
                </p>
                <Campo id="cuenta-codigo" label="Código de 6 números" error={error}>
                    <input
                        {...propsDeCampo("cuenta-codigo", error)}
                        ref={codigoRef}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        pattern="[0-9]{6}"
                        maxLength={6}
                        value={codigo}
                        onChange={e => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 6))}
                        className={`${propsDeCampo("cuenta-codigo", error).className} tracking-[0.4em] tabular-nums`}
                    />
                </Campo>
                <button type="submit" disabled={enviando} className="tc-btn tc-btn-primary h-12 w-full disabled:opacity-60">
                    {enviando ? "Entrando…" : "Entrar"}
                </button>
                <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <button type="button" className="min-h-11 text-[#6aa6ff]" onClick={() => { setPaso("mail"); setError(undefined); }}>
                        Cambiar mail
                    </button>
                    <button type="button" className="min-h-11 text-[#6aa6ff]" disabled={enviando} onClick={() => pedirCodigo()}>
                        Mandar otro código
                    </button>
                </div>
            </form>
        );
    }

    return (
        <form onSubmit={pedirCodigo} noValidate className="tc-card mt-6 space-y-4 p-6">
            <p className="text-sm text-slate-300">
                Entrá con tu mail para ver tus pedidos y comprar más rápido. Si es la primera vez, la cuenta se crea sola.
                Comprar sin cuenta sigue siendo posible.
            </p>
            <Campo id="cuenta-email" label="Tu mail" error={error}>
                <input
                    {...propsDeCampo("cuenta-email", error)}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
            </Campo>
            <button type="submit" disabled={enviando} className="tc-btn tc-btn-primary h-12 w-full disabled:opacity-60">
                {enviando ? "Enviando…" : "Mandarme el código"}
            </button>
            <p className="text-xs text-slate-400">Sin contraseña: cada vez que entres te mandamos un código nuevo.</p>
        </form>
    );
}

function Panel({ cuenta, onCuenta }: { cuenta: StoreAccount; onCuenta: (c: StoreAccount | null) => void }) {
    const [nombre, setNombre] = useState(cuenta.name ?? "");
    const [telefono, setTelefono] = useState(cuenta.phone ?? "");
    const [aviso, setAviso] = useState("");
    const [pedidos, setPedidos] = useState<StoreAccountOrder[] | null>(null);
    const [errorPedidos, setErrorPedidos] = useState(false);

    useEffect(() => {
        fetchAccountOrders().then(setPedidos).catch(() => setErrorPedidos(true));
    }, []);

    const guardar = async (event: React.FormEvent) => {
        event.preventDefault();
        setAviso("");
        try {
            onCuenta(await updateAccount({ name: nombre, phone: telefono }));
            setAviso("Guardado. Lo usamos para completar tus próximas compras.");
        } catch (causa) {
            setAviso(mensajeDeCuenta(causa));
        }
    };

    const salir = async () => {
        try { await logoutAccount(); } catch { /* La cookie vence sola; igual salimos de la pantalla. */ }
        track("account_logout");
        onCuenta(null);
    };

    return (
        <div className="mt-6 space-y-6">
            <section className="tc-card space-y-4 p-6" aria-labelledby="cuenta-datos">
                <h2 id="cuenta-datos" className="flex items-center gap-2 text-lg font-semibold">
                    <BsPerson aria-hidden /> Tus datos
                </h2>
                <p className="text-sm text-slate-300">{cuenta.email}</p>
                <form onSubmit={guardar} className="space-y-3">
                    <Campo id="cuenta-nombre" label="Nombre y apellido">
                        <input {...propsDeCampo("cuenta-nombre")} autoComplete="name" maxLength={200}
                            value={nombre} onChange={e => setNombre(e.target.value)} />
                    </Campo>
                    <Campo id="cuenta-telefono" label="Teléfono">
                        <input {...propsDeCampo("cuenta-telefono")} type="tel" autoComplete="tel" maxLength={50}
                            value={telefono} onChange={e => setTelefono(e.target.value)} />
                    </Campo>
                    <button type="submit" className="tc-btn tc-btn-primary h-11 px-6">Guardar</button>
                    <p role="status" aria-live="polite" className="text-sm text-emerald-300">{aviso}</p>
                </form>
            </section>

            <section className="tc-card space-y-4 p-6" aria-labelledby="cuenta-pedidos">
                <h2 id="cuenta-pedidos" className="flex items-center gap-2 text-lg font-semibold">
                    <BsBoxSeam aria-hidden /> Mis pedidos
                </h2>
                {errorPedidos ? (
                    <p className="text-sm text-red-400">No pudimos traer tus pedidos. Recargá la página.</p>
                ) : pedidos === null ? (
                    <p className="text-sm text-slate-400" role="status">Cargando…</p>
                ) : pedidos.length === 0 ? (
                    <p className="text-sm text-slate-300">
                        Todavía no hay compras con esta cuenta. Las compras que hagas con la sesión iniciada aparecen acá.{" "}
                        <Link href="/tienda" className="text-[#6aa6ff]">Ir a la tienda</Link>
                    </p>
                ) : (
                    <ul className="divide-y divide-white/10">
                        {pedidos.map(pedido => (
                            <li key={pedido.commerce_key}>
                                <Link
                                    href={enlaceDelPedido(pedido.commerce_key)}
                                    className="flex min-h-11 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 hover:text-[#6aa6ff]"
                                >
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate">{pedido.items.join(", ") || "Pedido"}</span>
                                        <span className="text-xs text-slate-400">{fecha(pedido.created_at)} · {estadoDelPedido(pedido)}</span>
                                    </span>
                                    <span className="tabular-nums">${precio(pedido.total_amount)}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <button type="button" onClick={salir} className="min-h-11 text-sm text-slate-400 hover:text-white">
                Cerrar sesión
            </button>
        </div>
    );
}
