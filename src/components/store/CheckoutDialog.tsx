"use client";

import { anotarParaResenas } from "@/lib/resenasGoogle";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useHydrated } from "@/hooks/use-hydrated";
import { fetchAccount } from "@/lib/storeAccount";
import { PROVINCIAS } from "@/lib/provincias";
import useCartStore from "@/store/cartStore";
import ProductCondition from "./ProductCondition";
import { intentoDeCheckout, prepararIntento } from "@/lib/checkoutKey";
import {
    olvidarPedido,
    enlaceDelPedido,
    pedidoGuardado,
    recordarPedidoDelIntento,
} from "@/lib/vueltaDelPago";
import {
    abrirElPago,
    armarPedido,
    crearPedidoConRecuperacion,
    codigoDeFalloDeCheckout,
    rechazoDefinitivo,
    reservarYPagarSiCoincide,
    recuperarIntento,
    revisarPedido,
    problemaDeCheckout,
    type ProblemaDeCheckout,
    ErrorDeCompra,
    mensajePedidoTerminado,
    hayErrores,
    LARGOS_DE_ENVIO,
    validarDatos,
    type DatosDeCompra,
    type DireccionDelFormulario,
    type ErroresDeCompra,
} from "@/lib/checkoutFlow";
import { aLineasDeCheckout, productosSoloRetiro } from "@/lib/cartLines";
import { huellaDelCarrito } from "@/lib/checkoutKey";
import { queHacerConElPendiente } from "@/lib/pedidoPendiente";
import { whatsappUrl } from "@/lib/businessProfile";
import { vencimientoReserva, importeConfirmado } from "@/lib/resumenDelPedido";
import { totalesDelCarrito } from "@/lib/totalesDelCarrito";
import { measure } from "@/lib/analytics/posthog";
import {
    quoteShipping,
    createOrder,
    requestPaymentLink,
    type StoreOrder,
} from "@/lib/storeApi";

/**
 * El checkout del comprador.
 *
 * Reemplaza la salida por WhatsApp: datos mínimos, envío o retiro, y al pago.
 *
 * **La lógica no vive acá.** Validar, armar el pedido y orquestar
 * crear → pedir link está en `src/lib/checkoutFlow.ts`, con tests: es donde
 * están los casos que cuestan plata, y un componente no se puede probar con la
 * misma facilidad.
 */

import { Campo, propsDeCampo } from "./checkout/Campo";
import { pesos, tarjeta } from "./checkout/estilo";
import { Pasos } from "./checkout/Pasos";
import { ResumenAConfirmar } from "./checkout/ResumenAConfirmar";
import { usePickupPoint } from "@/hooks/usePickupPoint";
import { PickupDetails } from "./PickupDetails";

interface CheckoutDialogProps {
    abierto: boolean;
    retiroSolicitado?: number;
    /** Lo que el comprador ya eligió en el carrito: no se le vuelve a preguntar. */
    entregaInicial?: "retiro" | "envio";
    onCerrar: () => void;
    onEntregaChange?: (entrega: "retiro" | "envio") => void;
}

export default function CheckoutDialog({ abierto, onCerrar, retiroSolicitado = 0, entregaInicial, onEntregaChange }: CheckoutDialogProps) {
    const hydrated = useHydrated();
    const router = useRouter();
    const { cart, destinoEnvio, removeFromCart } = useCartStore();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const ultimoDestinoCarrito = useRef(destinoEnvio);

    const [datos, setDatos] = useState<DatosDeCompra>({
        nombre: "",
        email: "",
        telefono: "",
        entrega: "retiro",
        direccion: {},
    });
    const ocupado = useRef(false);
    const [revision, setRevision] = useState<(Awaited<ReturnType<typeof revisarPedido>> & { huella: string; datos: DatosDeCompra; destinoCarrito: typeof destinoEnvio }) | null>(null);
    const [problema, setProblema] = useState<ProblemaDeCheckout | null>(null);
    const [productosRevisados, setProductosRevisados] = useState(0);
    const [estimadoEnvio, setEstimadoEnvio] = useState(0);
    const [errores, setErrores] = useState<ErroresDeCompra>({});
    const [enviando, setEnviando] = useState(false);
    const [comprobandoIntento, setComprobandoIntento] = useState(true);
    const [intentoPendiente, setIntentoPendiente] = useState(false);
    const [fallo, setFallo] = useState<string | null>(null);
    // Un pedido que quedó creado y sin link. Guardarlo es lo que permite
    // reintentar SOLO el link: volver a comprar crearía un segundo pedido con
    // su propia reserva sobre el mismo stock.
    // El pedido creado y esperando que el comprador confirme el total.
    // **Tiene stock reservado**: irse de esta pantalla no lo cancela, lo deja
    // recuperable por el mismo camino que un fallo del link.
    const [aConfirmar, setAConfirmar] = useState<StoreOrder | null>(null);
    const [pedidoPendiente, setPedidoPendiente] = useState<StoreOrder | null>(null);
    // Con qué carrito se armó el pedido pendiente. Comparar la huella una sola
    // vez, al recuperarlo, no alcanza: el comprador puede cambiar el carrito
    // DESPUÉS y quedarse con un botón que ofrece pagar otra cosa.
    const [huellaPendiente, setHuellaPendiente] = useState<string | null>(null);
    const { state: retiro, retry: reintentarRetiro } = usePickupPoint(abierto);
    const measurementStep = fallo ? "error" : aConfirmar ? "price_confirmation" : revision ? "review" : intentoPendiente ? "recovery" : "details";
    useEffect(() => {
        if (abierto) measure("checkout_step_view", { step_id: measurementStep, shipping_tier: datos.entrega === "envio" ? "shipping" : "pickup" });
    }, [abierto, measurementStep, datos.entrega]);

    // Con sesión de cuenta, completa sólo los campos vacíos: nunca pisa lo escrito.
    // El pedido queda en Mis pedidos porque la cookie viaja con el checkout.
    useEffect(() => {
        if (!abierto) return;
        let vivo = true;
        fetchAccount().then(cuenta => {
            if (!vivo || !cuenta) return;
            setDatos(previos => ({
                ...previos,
                nombre: previos.nombre || cuenta.name || "",
                email: previos.email || cuenta.email,
                telefono: previos.telefono || cuenta.phone || "",
            }));
        }).catch(() => undefined);
        return () => { vivo = false; };
    }, [abierto]);

    useEffect(() => {
        if (!retiroSolicitado) return;
        // Cambia la entrega sin borrar los datos personales ya escritos.
        const frame = requestAnimationFrame(() => {
            setDatos(previos => ({ ...previos, entrega: "retiro" }));
            setRevision(null);
            setErrores({});
            setFallo(null);
        });
        return () => cancelAnimationFrame(frame);
    }, [retiroSolicitado]);

    // Al abrir, la entrega arranca como la dejó el carrito (y con el destino que
    // ya cotizó). Solo cambia la entrega: los datos personales se conservan.
    useEffect(() => {
        if (!abierto || !entregaInicial) return;
        const frame = requestAnimationFrame(() => {
            const cambioDestino = JSON.stringify(ultimoDestinoCarrito.current) !== JSON.stringify(destinoEnvio);
            ultimoDestinoCarrito.current = destinoEnvio;
            // Sólo la revisión no reservada se invalida; nunca se cambia un payload enviado.
            setRevision(actual => actual && (actual.datos.entrega !== entregaInicial || (entregaInicial === "envio" && cambioDestino)) ? null : actual);
            setDatos(previos =>
                entregaInicial === "envio"
                    ? {
                          ...previos,
                          entrega: "envio",
                          direccion: {
                              ...previos.direccion,
                              province: cambioDestino ? destinoEnvio.province : previos.direccion?.province || destinoEnvio.province,
                              postal_code: cambioDestino ? destinoEnvio.postal_code : previos.direccion?.postal_code || destinoEnvio.postal_code,
                          },
                      }
                    : { ...previos, entrega: "retiro" }
            );
        });
        return () => cancelAnimationFrame(frame);
    }, [abierto, entregaInicial, destinoEnvio]);

    useEffect(() => {
        if (!abierto) return;
        const comprobar = () => {
            try {
                setIntentoPendiente(!!intentoDeCheckout(window.localStorage));
            } catch (error) {
                setIntentoPendiente(true);
                setFallo(error instanceof Error ? error.message : "No pudimos recuperar tu compra. Escribinos antes de volver a comprar.");
            }
            setComprobandoIntento(false);
        };
        const frame = requestAnimationFrame(comprobar);
        // Si otra pestaña confirma, este formulario también deja de ofrecer cambios.
        window.addEventListener("storage", comprobar);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("storage", comprobar);
        };
    }, [abierto]);


    useEffect(() => {
        const dialog = dialogRef.current;
        if (!abierto || !dialog) return;
        dialog.showModal();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previousOverflow;
            dialog.close();
        };
    }, [abierto]);

    const items = useMemo(
        () =>
            cart.map(item => ({
                slug: item.storeSlug,
                quantity: item.quantity,
                nombre: item.product?.name,
                shipping_enabled: item.shipping_enabled,
            })),
        [cart]
    );

    // Lo que el carrito venía mostrando por los productos. **Solo sirve para
    // avisar si el precio cambió**: ningún importe de la confirmación sale de
    // acá, todos salen del pedido que creó el servidor.
    const estimadoDeProductos = useMemo(() => totalesDelCarrito(cart).productos, [cart]);

    const huellaActual = useMemo(
        () => huellaDelCarrito(aLineasDeCheckout(items).lineas),
        [items]
    );

    const contextoRevision = JSON.stringify([datos, huellaActual, estimadoDeProductos, destinoEnvio, abierto]);
    const contextoActual = useRef(contextoRevision);
    useEffect(() => { contextoActual.current = contextoRevision; }, [contextoRevision]);

    // **Un pedido creado y sin pagar sobrevive a la recarga**, y se suelta si
    // el carrito pasa a ser otro. La regla completa, con sus bordes, vive en
    // `src/lib/pedidoPendiente.ts`, que es lo que se puede probar.
    const decisionPendiente = (() => {
        if (!hydrated) return { accion: "nada" } as const;
        try {
            return queHacerConElPendiente({
                guardado: pedidoGuardado(window.localStorage),
                huellaActual,
                huellaEnPantalla: huellaPendiente,
            });
        } catch {
            return { accion: "nada" } as const;
        }
    })();
    // Ajuste condicionado durante render: nunca se presenta un pedido de otro carrito.
    if (decisionPendiente.accion === "recuperar") {
        const g = decisionPendiente.pedido;
        setPedidoPendiente({
            ...g.reserva,
            commerce_key: g.clave,
            access_token: g.token,
            total_amount: g.total ?? NaN,
            currency: g.moneda ?? "ARS",
        } as StoreOrder);
        setHuellaPendiente(g.huella);
        setFallo("Tenés un pedido reservado esperando el pago.");
    } else if (decisionPendiente.accion === "soltar") {
        setPedidoPendiente(null);
        setHuellaPendiente(null);
        setFallo(null);
    }

    useEffect(() => {
        if (!abierto || enviando || revision || aConfirmar || intentoPendiente) return;
        const input = dialogRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        input?.focus({ preventScroll: true });
        input?.closest("[data-checkout-field]")?.scrollIntoView({ block: "nearest" });
    }, [errores, abierto, enviando, revision, aConfirmar, intentoPendiente]);

    const irAPagar = (url: string) => {
        measure("add_payment_info", { payment_type: "mercado_pago", shipping_tier: datos.entrega === "envio" ? "shipping" : "pickup" });
        window.location.href = url;
    };

    const recuperarCompra = async (): Promise<boolean> => {
        const payload = intentoDeCheckout(window.localStorage);
        if (!payload) return false;
        setIntentoPendiente(true);
        const pedido = await recuperarIntento(window.localStorage, {
            crearPedido: payload => crearPedidoConRecuperacion(createOrder, payload, window.localStorage),
            pedirLink: requestPaymentLink,
            recordar: async pedido => {
                await recordarPedidoDelIntento(window.localStorage, {
                    clave: pedido.commerce_key, checkoutKey: payload.checkout_key,
                    token: pedido.access_token, total: pedido.total_amount, moneda: pedido.currency,
                    huella: huellaDelCarrito(payload.items),
                    reserva: { reservation_expires_at: pedido.reservation_expires_at, created_at: pedido.created_at, expires_at: pedido.expires_at, reserved_until: pedido.reserved_until },
                });
                await anotarParaResenas(window.localStorage, { clave: pedido.commerce_key, email: payload.customer_email, envio: !!payload.shipping_address });
            },
        });
        if (!pedido) return false;
        setPedidoPendiente(pedido);
        setAConfirmar(pedido);
        setRevision(null);
        setHuellaPendiente(huellaDelCarrito(payload.items));
        setProductosRevisados(pedido.subtotal_amount);
        setEstimadoEnvio(pedido.shipping_amount);
        return true;
    };

    const retomarIntento = async () => {
        if (ocupado.current) return;
        ocupado.current = true;
        setEnviando(true);
        setFallo(null);
        try {
            await recuperarCompra();
        } catch (error) {
            measure("checkout_error", { step_id: "recovery", error_code: codigoDeFalloDeCheckout(error) });
            if (rechazoDefinitivo(error)) {
                const p = problemaDeCheckout(error, items);
                setProblema(p);
                setErrores(p.campos ?? {});
                setFallo(p.mensaje);
                setRevision(null);
                setIntentoPendiente(!!intentoDeCheckout(window.localStorage));
            } else if (error instanceof ErrorDeCompra && error.pedido && mensajePedidoTerminado(error.pedido)) {
                if (error.pedido.status === "paid" || error.pedido.status === "paid_pending_stock_commit" || error.pedido.status === "payment_reversed") {
                    router.push(enlaceDelPedido(error.pedido.commerce_key));
                } else {
                    olvidarPedido(window.localStorage, error.pedido.commerce_key);
                    setIntentoPendiente(false);
                    setPedidoPendiente(null);
                    setHuellaPendiente(null);
                }
                setFallo(error.message);
            } else {
                setFallo(error instanceof Error && !(error instanceof ErrorDeCompra) ? error.message
                    : "No pudimos recuperar tu pedido. Reintentá o escribinos antes de cambiar los datos o pagar.");
            }
        } finally {
            ocupado.current = false;
            setEnviando(false);
        }
    };

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Otra pestaña puede haber enviado el pedido mientras este formulario estaba abierto.
        try {
            if (intentoDeCheckout(window.localStorage)) {
                await retomarIntento();
                return;
            }
        } catch (error) {
            setIntentoPendiente(true);
            setFallo(error instanceof Error ? error.message : "No pudimos recuperar tu compra.");
            return;
        }
        const encontrados = validarDatos(datos, items);
        setErrores(encontrados);
        setFallo(null);
        if (hayErrores(encontrados)) {
            measure("checkout_validation_error", { invalid_field_count: Object.keys(encontrados).length,
                field_name: Object.keys(encontrados)[0], step_id: "details" });
            return;
        }
        if (datos.entrega === "retiro" && retiro.status !== "ready") return;
        if (ocupado.current || pedidoPendiente || aConfirmar) return;
        ocupado.current = true;
        setEnviando(true);
        setProblema(null);
        try {
            const r = await revisarPedido(datos, items, estimadoDeProductos, quoteShipping);
            if (contextoActual.current !== contextoRevision) {
                setFallo("El carrito o el destino cambió. Revisá el pedido otra vez.");
                return;
            }
            setRevision({ ...r, datos: structuredClone(datos), huella: huellaActual, destinoCarrito: { ...destinoEnvio } });
            setEstimadoEnvio(r.envio);
            setProductosRevisados(r.productos);
            measure("add_shipping_info", { shipping_tier: datos.entrega === "envio" ? "shipping" : "pickup", currency: "ARS", value: r.productos });
        } catch (error) {
            if (contextoActual.current !== contextoRevision) {
                setFallo("El carrito o el destino cambió. Revisá el pedido otra vez.");
                return;
            }
            const p = problemaDeCheckout(error, items);
            measure("checkout_error", { step_id: "review", shipping_tier: datos.entrega === "envio" ? "shipping" : "pickup", error_code: codigoDeFalloDeCheckout(error) });
            setErrores(p.campos ?? {});
            setProblema(p);
            setFallo(p.mensaje);
        } finally {
            ocupado.current = false;
            setEnviando(false);
        }
    };

    const confirmarRevision = async () => {
        if (!revision || ocupado.current || pedidoPendiente || aConfirmar) return;
        if (revision.datos.entrega === "retiro" && retiro.status !== "ready") return;
        if (revision.datos.entrega !== datos.entrega || (entregaInicial && revision.datos.entrega !== entregaInicial) || hayErrores(validarDatos(revision.datos, items)) || revision.huella !== huellaActual || revision.productos !== estimadoDeProductos || JSON.stringify(revision.datos) !== JSON.stringify(datos) || (revision.datos.entrega === "envio" && JSON.stringify(revision.destinoCarrito) !== JSON.stringify(destinoEnvio))) {
            setRevision(null);
            setFallo("El carrito cambió. Revisá el pedido otra vez.");
            return;
        }
        if (!window.navigator.locks) {
            measure("checkout_error", { step_id: "confirmation", error_code: "browser_locks_unavailable" });
            setFallo("Para comprar, abrí la tienda con HTTPS en un navegador actualizado.");
            return;
        }

        ocupado.current = true;
        setEnviando(true);
        setFallo(null);
        try {
            const { payload, recuperado } = await prepararIntento(window.localStorage, aLineasDeCheckout(items).lineas,
                (clave, secreto) => armarPedido(revision.datos, items, clave, secreto, revision.quoteId));
            setIntentoPendiente(true);
            const { pedido, checkoutUrl } = await reservarYPagarSiCoincide(
                {
                    crearPedido: payload => crearPedidoConRecuperacion(createOrder, payload, window.localStorage),
                    pedirLink: requestPaymentLink,
                    // Se anota apenas el pedido existe, antes de pedir el link:
                    // es lo que permite volver si el pago no llega a abrirse, y
                    // lo que la pantalla de vuelta usa para preguntar el estado
                    // sin depender de los parametros de la URL.
                    recordar: async (pedido) => {
                        await recordarPedidoDelIntento(window.localStorage, {
                            clave: pedido.commerce_key,
                            checkoutKey: payload.checkout_key,
                            token: pedido.access_token ?? null,
                            total: pedido.total_amount,
                            moneda: pedido.currency,
                            // Con que carrito se creo: es lo que despues
                            // decide si este pedido todavia es el de la compra
                            // que el comprador tiene a la vista.
                            huella: huellaDelCarrito(payload.items),
                            reserva: { reservation_expires_at: pedido.reservation_expires_at, created_at: pedido.created_at, expires_at: pedido.expires_at, reserved_until: pedido.reserved_until },
                        });
                        setPedidoPendiente(pedido);
                        setHuellaPendiente(huellaDelCarrito(payload.items));
                        await anotarParaResenas(window.localStorage, { clave: pedido.commerce_key, email: payload.customer_email, envio: !!payload.shipping_address });
                    },
                },
                payload, revision.productos, revision.envio, recuperado
            );
            setRevision(null);
            if (checkoutUrl) irAPagar(checkoutUrl);
            else setAConfirmar(pedido);
            setHuellaPendiente(huellaDelCarrito(payload.items));
            setEnviando(false);
        } catch (error) {
            measure("checkout_error", { step_id: "confirmation", error_code: codigoDeFalloDeCheckout(error) });
            if (error instanceof ErrorDeCompra) {
                const p = problemaDeCheckout(error, items);
                setProblema(p);
                const definitivo = rechazoDefinitivo(error);
                if (definitivo) setIntentoPendiente(!!intentoDeCheckout(window.localStorage));
                setFallo(error.pedido || definitivo ? p.mensaje : "No pudimos confirmar tu pedido. Recuperalo antes de cambiar los datos o pagar.");
                setErrores(p.campos ?? {});
                setRevision(null);
                if (error.pedido && mensajePedidoTerminado(error.pedido)) {
                    if (error.pedido.status === "paid" || error.pedido.status === "paid_pending_stock_commit" || error.pedido.status === "payment_reversed") {
                        router.push(enlaceDelPedido(error.pedido.commerce_key));
                    } else {
                        olvidarPedido(window.localStorage, error.pedido.commerce_key);
                        setIntentoPendiente(false);
                    }
                    setPedidoPendiente(null);
                    setHuellaPendiente(null);
                    setEnviando(false);
                    return;
                }
                const recuperable = error.pedido;
                setPedidoPendiente(recuperable);
                setHuellaPendiente(recuperable ? huellaActual : null);
            } else {
                setIntentoPendiente(true);
                setRevision(null);
                setFallo(error instanceof Error ? error.message : "No pudimos completar la compra. Probá de nuevo.");
            }
            setEnviando(false);
        } finally {
            ocupado.current = false;
        }
    };

    const confirmarYPagar = async () => {
        if (!aConfirmar || ocupado.current || (aConfirmar.shipping === null && retiro.status !== "ready")) return;
        ocupado.current = true;
        setEnviando(true);
        setFallo(null);
        try {
            const url = await abrirElPago(
                { crearPedido: createOrder, pedirLink: requestPaymentLink },
                aConfirmar
            );
            // La clave NO se olvida acá: entre esto y el pago hay una pantalla
            // de Mercado Pago de la que se puede volver, y ahí todavía tiene que
            // servir para recuperar el mismo pedido.
            irAPagar(url);
        } catch (error) {
            measure("checkout_error", { step_id: "payment", error_code: codigoDeFalloDeCheckout(error) });
            const p = problemaDeCheckout(error, items);
            setProblema(p);
            setFallo(p.mensaje);
            // El pedido sigue vivo y con su token: se ofrece reintentar solo el
            // link en vez de crear otro.
            setPedidoPendiente(aConfirmar);
            setAConfirmar(null);
            setEnviando(false);
        } finally {
            ocupado.current = false;
        }
    };

    const reintentarSoloElLink = async () => {
        if (!pedidoPendiente?.access_token || ocupado.current) return;
        try {
            if (intentoDeCheckout(window.localStorage)) {
                await retomarIntento();
                return;
            }
            // Los guardados antiguos no tienen payload/importes completos. Consultar
            // la referencia pública permite recuperar su estado sin crear otro pedido.
            router.push(enlaceDelPedido(pedidoPendiente.commerce_key));
        } catch {
            setFallo("No pudimos recuperar el acceso. Escribinos con el número de este pedido antes de volver a comprar.");
        }
    };

    if (!abierto) return null;

    const pedidoEncabezado = aConfirmar ?? pedidoPendiente;
    const numeroPedido = pedidoEncabezado?.commerce_key;
    const subtotalEncabezado = pedidoEncabezado ? importeConfirmado(pedidoEncabezado.subtotal_amount) : estimadoDeProductos;
    const soloRetiro = productosSoloRetiro(items);
    const esEnvio = datos.entrega === "envio";
    const cambiarDireccion = (cambio: Partial<DireccionDelFormulario>) =>
        setDatos({ ...datos, direccion: { ...datos.direccion, ...cambio } });
    const cambiarEntrega = (entrega: "retiro" | "envio") => {
        // El carrito debe reflejar lo que eligió acá: cerrar y volver no cambia la modalidad.
        onEntregaChange?.(entrega);
        setDatos(previos => ({ ...previos, entrega, direccion: {
            ...previos.direccion,
            province: previos.direccion?.province || destinoEnvio.province,
            postal_code: previos.direccion?.postal_code || destinoEnvio.postal_code,
        } }));
    };

    const paso: 1 | 2 | 3 = aConfirmar ? 3 : revision ? 2 : 1;
    const cantidadDeProductos = cart.reduce((suma, item) => suma + item.quantity, 0);
    const datosRetiro = <PickupDetails state={retiro} retry={reintentarRetiro} step={revision ? "review" : "details"}
        chooseShipping={soloRetiro.length || problema?.ofrecerRetiro ? undefined : () => {
            cambiarEntrega("envio");
            setRevision(null);
            setFallo(null);
            setErrores({});
        }}
        contactHref={whatsappUrl("Hola, necesito confirmar el retiro de mi compra en la tienda.")} />;

    return (
            <dialog
                ref={dialogRef}
                aria-label="Finalizar compra"
                onCancel={event => {
                    event.preventDefault();
                    if (!enviando) onCerrar();
                }}
                className="fixed inset-x-0 bottom-0 top-auto m-0 hidden max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border-0 bg-white p-0 text-slate-950 backdrop:bg-black/60 open:flex dark:bg-slate-950 dark:text-slate-50 sm:inset-0 sm:m-auto sm:rounded-2xl"
            >
                {/* Encabezado fijo: dónde está el comprador y qué está comprando. */}
                <div data-checkout-header className="shrink-0 border-b border-slate-200 bg-white/95 px-5 pb-3 pt-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold text-slate-950 dark:text-slate-50">
                            {aConfirmar ? "Revisá y confirmá tu compra" : revision ? "Revisá tu pedido" : "Tus datos y entrega"}
                        </h2>
                        <button type="button" onClick={onCerrar} disabled={enviando} aria-label="Volver al carrito" className="inline-flex min-h-11 items-center justify-center rounded-full px-3 text-sm text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800">
                            ← Carrito
                        </button>
                    </div>
                    <Pasos actual={paso} />
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        {cantidadDeProductos} {cantidadDeProductos === 1 ? "producto" : "productos"} · {!pedidoEncabezado && "Estimado: "}{subtotalEncabezado === null ? "Productos por confirmar" : pesos(subtotalEncabezado)}
                        {paso === 1 ? (datos.entrega === "envio" ? " + envío" : " · retiro sin costo") : ""}
                    </p>
                </div>

                <div data-checkout-scroll className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-5">
                {errores.carrito && (
                    <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                        {errores.carrito}
                    </p>
                )}

                {(comprobandoIntento || intentoPendiente) && !aConfirmar ? (
                    <div className="mt-4 flex flex-col gap-3">
                        <p>Antes de continuar, recuperá tu pedido y revisá los datos que quedaron guardados.</p>
                        {fallo && <p role="alert">{fallo}</p>}
                        <button type="button" onClick={retomarIntento} disabled={enviando || comprobandoIntento} className="min-h-12 rounded-full bg-primary px-5 font-semibold text-white disabled:opacity-50">
                            {enviando || comprobandoIntento ? "Un momento…" : "Recuperar y revisar pedido"}
                        </button>
                    </div>
                ) : aConfirmar ? (
                    <ResumenAConfirmar
                        pedido={aConfirmar}
                        condiciones={huellaPendiente === huellaActual ? (
                            <div><p className="text-sm">Condición de los productos del carrito:</p>
                                <ul>{cart.map(item => <li key={item.cartKey}>{item.product.name} · <ProductCondition condition={item.product.storeCondition} /></li>)}</ul>
                            </div>
                        ) : <p className="text-sm">No tenemos la condición de los productos de este pedido. Escribinos para confirmarla.</p>}
                        estimadoDeProductos={productosRevisados}
                        estimadoDeEnvio={estimadoEnvio}
                        enviando={enviando}
                        fallo={fallo}
                        onPagar={confirmarYPagar}
                        onActualizar={retomarIntento}
                        retiro={<PickupDetails state={retiro} retry={reintentarRetiro} existingOrder />}
                        entregaConfirmada={aConfirmar.shipping !== null || retiro.status === "ready"}
                        onVolver={() => {
                            // **No se cancela el pedido.** Ya tiene stock
                            // reservado; queda recuperable por el mismo camino
                            // que un fallo del link, y vence solo si nadie lo
                            // paga.
                            setPedidoPendiente(aConfirmar);
                            setAConfirmar(null);
                            setFallo("Tenés un pedido reservado esperando el pago.");
                        }}
                    />
                ) : revision ? (
                    <div className="mt-4 flex flex-col gap-3" aria-live="polite">
                        {pedidoPendiente && vencimientoReserva(pedidoPendiente) && <p className="text-sm">Pedido {pedidoPendiente.commerce_key}. Reservado hasta {vencimientoReserva(pedidoPendiente)}.</p>}
                        <section className={tarjeta}>
                            <h3 className="text-sm font-semibold">Productos</h3>
                            <ul className="mt-2 space-y-2 text-sm">
                                {cart.map(item => (
                                    <li key={item.cartKey} className="flex items-start justify-between gap-3">
                                        <span className="min-w-0">
                                            {item.product.name} <ProductCondition condition={item.product.storeCondition} />
                                            <span className="block text-xs text-slate-500 dark:text-slate-400">{item.quantity} × {pesos(item.product.retail_price)}</span>
                                        </span>
                                        <span className="shrink-0 tabular-nums">{pesos(item.quantity * item.product.retail_price)}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                        <section className={`${tarjeta} grid gap-3 text-sm sm:grid-cols-2`}>
                            <div>
                                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{revision.datos.entrega === "retiro" ? "Retiro" : "Envío a"}</h3>
                                <p className="mt-1">{revision.datos.entrega === "retiro"
                                    ? "Retiro en el local"
                                    : [revision.datos.direccion?.street, revision.datos.direccion?.number,
                                        revision.datos.direccion?.floor && "Piso " + revision.datos.direccion.floor,
                                        revision.datos.direccion?.apartment && "Depto " + revision.datos.direccion.apartment,
                                        revision.datos.direccion?.city,
                                        PROVINCIAS.find(([codigo]) => codigo === revision.datos.direccion?.province)?.[1] ?? revision.datos.direccion?.province,
                                        "CP " + revision.datos.direccion?.postal_code].filter(Boolean).join(" · ")}</p>
                                {revision.datos.entrega === "retiro" && datosRetiro}
                            </div>
                            <div>
                                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Contacto</h3>
                                <p className="mt-1 break-words">{revision.datos.nombre} · {revision.datos.email} {revision.datos.telefono}</p>
                            </div>
                        </section>
                        <dl className="rounded-2xl bg-slate-50 p-4 text-sm dark:bg-slate-900">
                            <div className="flex justify-between"><dt className="text-slate-600 dark:text-slate-400">Productos</dt><dd className="tabular-nums">{pesos(revision.productos)}</dd></div>
                            <div className="mt-1 flex justify-between"><dt className="text-slate-600 dark:text-slate-400">Envío</dt><dd className="tabular-nums">{revision.envio ? pesos(revision.envio) : "Gratis"}</dd></div>
                            <div className="mt-2 flex items-baseline justify-between border-t border-slate-200 pt-2 dark:border-slate-800"><dt className="font-semibold">Total estimado</dt><dd className="text-lg font-semibold tabular-nums">{pesos(revision.total)}</dd></div>
                        </dl>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Todavía no reservaste. Si cambia el total, te vamos a pedir que lo confirmes.</p>
                        {fallo && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:bg-rose-500/10 dark:text-rose-300">{fallo}</p>}
                        <button type="button" disabled={enviando || (revision.datos.entrega === "retiro" && retiro.status !== "ready")} onClick={confirmarRevision} className="min-h-12 rounded-full bg-primary px-5 text-base font-semibold text-white transition hover:bg-primary/90 disabled:opacity-50">{enviando ? "Un momento…" : "Confirmar y pagar"}</button>
                        <button type="button" disabled={enviando} onClick={() => { setRevision(null); setFallo(null); }} className="min-h-11 rounded-full border border-slate-300 px-5 text-sm dark:border-slate-700">Cambiar datos</button>
                    </div>
                ) : (
                <form className="mt-4 flex flex-col gap-4" onSubmit={onSubmit}>
                    <fieldset disabled={enviando || pedidoPendiente !== null} className="flex flex-col gap-4 border-0 p-0">
                    {/* Entrega primero: define el costo y qué datos hacen falta. */}
                    <fieldset className="flex flex-col gap-2">
                        <legend className="mb-2 text-sm font-semibold">¿Cómo lo recibís?</legend>
                        <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-sm transition ${!esEnvio ? "border-primary bg-primary/10" : "border-slate-300 dark:border-slate-700"}`}>
                            <input
                                type="radio"
                                name="entrega"
                                className="mt-1 accent-[#1a6dff]"
                                checked={!esEnvio}
                                onChange={() => cambiarEntrega("retiro")}
                            />
                            <span className="flex-1">
                                <span className="flex justify-between gap-2 font-semibold">Retiro en el local <span className="text-emerald-600 dark:text-emerald-400">Gratis</span></span>
                            </span>
                        </label>
                        <label className={`flex items-start gap-3 rounded-2xl border p-4 text-sm transition ${soloRetiro.length ? "cursor-not-allowed opacity-60" : "cursor-pointer"} ${esEnvio ? "border-primary bg-primary/10" : "border-slate-300 dark:border-slate-700"}`}>
                            <input
                                type="radio"
                                name="entrega"
                                className="mt-1 accent-[#1a6dff]"
                                checked={esEnvio}
                                disabled={soloRetiro.length > 0}
                                aria-describedby={soloRetiro.length ? "solo-retiro" : undefined}
                                onChange={() => cambiarEntrega("envio")}
                            />
                            <span className="flex-1">
                                <span className="block font-semibold">Envío a domicilio</span>
                                <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">El costo se calcula con tu dirección antes de reservar.</span>
                                {soloRetiro.length > 0 && <span id="solo-retiro" className="mt-1 block text-xs">Solo retiro en el local: {soloRetiro.join(", ")}. Elegí retirar en el local.</span>}
                            </span>
                        </label>
                    </fieldset>
                    {!esEnvio && datosRetiro}

                    <section className="flex flex-col gap-3">
                        <div>
                            <h3 className="text-sm font-semibold">Tus datos</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Comprás como invitado. No necesitás crear una cuenta.</p>
                        </div>
                    <Campo id="ck-nombre" label="Nombre y apellido" error={errores.nombre}>
                        <input
                            {...propsDeCampo("ck-nombre", errores.nombre)}
                            autoComplete="name"
                            value={datos.nombre}
                            onChange={e => setDatos({ ...datos, nombre: e.target.value })}
                        />
                    </Campo>

                    {/* Por acá llega el aviso de que el pedido salió. */}
                    <Campo id="ck-email" label="Mail" error={errores.email}>
                        <input
                            {...propsDeCampo("ck-email", errores.email)}
                            type="email"
                            autoComplete="email"
                            inputMode="email"
                            value={datos.email}
                            onChange={e => setDatos({ ...datos, email: e.target.value })}
                        />
                    </Campo>

                    <Campo
                        id="ck-tel"
                        label={esEnvio ? "Teléfono (para que el correo te ubique)" : "Teléfono (opcional)"}
                        error={errores.telefono}
                    >
                        <input
                            {...propsDeCampo("ck-tel", errores.telefono)}
                            type="tel"
                            autoComplete="tel"
                            value={datos.telefono ?? ""}
                            onChange={e => setDatos({ ...datos, telefono: e.target.value })}
                        />
                    </Campo>
                    </section>

                    {/* La dirección aparece solo para envío: pedirla siempre hace
                        abandonar a quien iba a retirar por el local. */}
                    {esEnvio && (
                        <section className="flex flex-col gap-3">
                            <h3 className="text-sm font-semibold">Dirección de entrega</h3>
                            <div className="grid grid-cols-[1fr_6rem] gap-3">
                                <Campo id="ck-calle" label="Calle" error={errores.street}>
                                    <input
                                        {...propsDeCampo("ck-calle", errores.street)}
                                        autoComplete="address-line1"
                                        maxLength={LARGOS_DE_ENVIO.street}
                                        value={datos.direccion?.street ?? ""}
                                        onChange={e => cambiarDireccion({ street: e.target.value })}
                                    />
                                </Campo>
                                <Campo id="ck-numero" label="Número" error={errores.number}>
                                    <input
                                        {...propsDeCampo("ck-numero", errores.number)}
                                        inputMode="numeric"
                                        maxLength={LARGOS_DE_ENVIO.number}
                                        value={datos.direccion?.number ?? ""}
                                        onChange={e => cambiarDireccion({ number: e.target.value })}
                                    />
                                </Campo>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <Campo id="ck-piso" label="Piso (opcional)" error={errores.floor}>
                                    <input
                                        {...propsDeCampo("ck-piso", errores.floor)}
                                        autoComplete="address-line2"
                                        maxLength={LARGOS_DE_ENVIO.floor}
                                        value={datos.direccion?.floor ?? ""}
                                        onChange={e => cambiarDireccion({ floor: e.target.value })}
                                    />
                                </Campo>
                                <Campo id="ck-depto" label="Depto (opcional)" error={errores.apartment}>
                                    <input
                                        {...propsDeCampo("ck-depto", errores.apartment)}
                                        maxLength={LARGOS_DE_ENVIO.apartment}
                                        value={datos.direccion?.apartment ?? ""}
                                        onChange={e => cambiarDireccion({ apartment: e.target.value })}
                                    />
                                </Campo>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <Campo id="ck-ciudad" label="Localidad" error={errores.city}>
                                    <input
                                        {...propsDeCampo("ck-ciudad", errores.city)}
                                        autoComplete="address-level2"
                                        maxLength={LARGOS_DE_ENVIO.city}
                                        value={datos.direccion?.city ?? ""}
                                        onChange={e => cambiarDireccion({ city: e.target.value })}
                                    />
                                </Campo>
                                <Campo id="ck-cp" label="Código postal" error={errores.postal_code}>
                                    <input
                                        {...propsDeCampo("ck-cp", errores.postal_code)}
                                        autoComplete="postal-code"
                                        value={datos.direccion?.postal_code ?? ""}
                                        onChange={e => cambiarDireccion({ postal_code: e.target.value })}
                                    />
                                </Campo>
                            </div>
                            <Campo id="ck-prov" label="Provincia" error={errores.province}>
                                <select
                                    {...propsDeCampo("ck-prov", errores.province)}
                                    autoComplete="address-level1"
                                    value={datos.direccion?.province ?? ""}
                                    onChange={e => cambiarDireccion({ province: e.target.value })}
                                >
                                    <option value="">Elegí una</option>
                                    {PROVINCIAS.map(([codigo, nombre]) => (
                                        <option key={codigo} value={codigo}>{nombre}</option>
                                    ))}
                                </select>
                            </Campo>
                        </section>
                    )}

                    </fieldset>
                    {/* La revisión cotiza antes de reservar; el servidor confirma el importe. */}
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        {esEnvio
                            ? "En el paso siguiente ves el costo del envío y el total, antes de reservar."
                            : "Retirás por el local, así que no se cobra envío."}
                    </p>

                    {fallo && (
                        <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">
                            <p role="alert">{fallo}</p>
                            {!pedidoPendiente && retiro.status === "ready" && problema?.ofrecerRetiro && <button type="button" className="min-h-11 underline" onClick={() => { cambiarEntrega("retiro"); setErrores({}); setRevision(null); setFallo(null); setProblema(null); }}>Retirar en el local</button>}
                            {!pedidoPendiente && problema?.quitarSlug && <button type="button" className="min-h-11 underline" onClick={() => { cart.filter(i => i.storeSlug === problema.quitarSlug).forEach(i => removeFromCart(i.cartKey)); setFallo(null); setProblema(null); }}>Quitar del carrito</button>}
                            {pedidoPendiente && (
                                <>
                                    <p className="mt-1 text-xs">
                                        Tu pedido {pedidoPendiente.commerce_key} quedó reservado por{" "}
                                        {importeConfirmado(pedidoPendiente.total_amount) !== null ? pesos(pedidoPendiente.total_amount, pedidoPendiente.currency) : "un importe por confirmar"}. No lo
                                        pidas de nuevo: reintentá el pago. {vencimientoReserva(pedidoPendiente) && `Reservado hasta ${vencimientoReserva(pedidoPendiente)}.`}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={reintentarSoloElLink}
                                        disabled={enviando || !pedidoPendiente.access_token}
                                        className="mt-2 inline-flex min-h-10 items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-white disabled:opacity-50"
                                    >
                                        Reintentar el pago
                                    </button>
                                </>
                            )}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={enviando || cart.length === 0 || pedidoPendiente !== null || (!esEnvio && retiro.status !== "ready")}
                        className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-5 text-base font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {enviando ? "Un momento…" : problema?.recalcularEnvio ? "Volver a calcular envío" : "Revisar pedido"}
                    </button>
                </form>
                )}
                <a href="/devoluciones" target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-11 items-center justify-center text-sm text-slate-600 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-slate-300">Devoluciones y garantía (nueva pestaña)</a>
                <a className="mt-4 flex min-h-11 items-center justify-center text-sm text-slate-600 underline-offset-4 hover:underline dark:text-slate-400" href={whatsappUrl("Hola, necesito ayuda con " + (numeroPedido ? "el pedido " + numeroPedido : "mi compra en la tienda") + ".")} target="_blank" rel="noopener noreferrer">{problema?.consultarEnvio ? "Consultar por este envío" : "¿Dudas? Escribinos por WhatsApp"}</a>
                </div>
            </dialog>
    );
}
