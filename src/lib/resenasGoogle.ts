/**
 * Datos para el opt-in de Reseñas de Clientes en Google.
 *
 * El auxiliar de reseñas guarda el correo por un tiempo limitado y lo vincula
 * con un ID distinto de la clave que autoriza consultar el pedido.
 */
const ESPACIO = "tc:resenas-google";
const VIGENCIA_MS = 7 * 24 * 60 * 60 * 1000;
const DIAS_DE_ENVIO = 3;

type Almacen = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export interface DatosParaResenas {
    idPedido: string;
    email: string;
    envio: boolean;
}

type Registro = DatosParaResenas & { venceEn: number };

const idDeResena = async (clave: string): Promise<string> => {
    const contenido = new TextEncoder().encode(`tc.google-customer-reviews:v1:${clave}`);
    const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", contenido));
    return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
};

export const anotarParaResenas = async (
    almacen: Almacen,
    { clave, email, envio }: { clave: string; email: string; envio: boolean },
    ahora = Date.now(),
): Promise<void> => {
    try {
        const registro: Registro = { idPedido: await idDeResena(clave), email, envio, venceEn: ahora + VIGENCIA_MS };
        almacen.setItem(ESPACIO, JSON.stringify(registro));
    } catch {
        // Sin almacenamiento no hay encuesta; la compra sigue igual.
    }
};

export const datosParaResenas = async (
    almacen: Almacen | null,
    clave: string,
    ahora = Date.now(),
): Promise<DatosParaResenas | null> => {
    if (!almacen) return null;
    try {
        // Resolver el ID antes de leer para que ambas lecturas vean la misma migración.
        const idPedido = await idDeResena(clave);
        const original = almacen.getItem(ESPACIO);
        if (!original) return null;
        const dato = JSON.parse(original) as Partial<Registro & { clave: string }> | null;
        if (!dato || typeof dato.email !== "string" || !dato.email || typeof dato.envio !== "boolean") return null;
        const datos = { idPedido, email: dato.email, envio: dato.envio };

        if (typeof dato.clave === "string" && !dato.idPedido) {
            if (dato.clave !== clave || almacen.getItem(ESPACIO) !== original) return null;
            // Los registros anteriores no tienen fecha. Se les da el mismo plazo a partir de esta lectura.
            const registro: Registro = { ...datos, venceEn: ahora + VIGENCIA_MS };
            almacen.setItem(ESPACIO, JSON.stringify(registro));
            return datos;
        }

        if (typeof dato.venceEn !== "number" || !Number.isFinite(dato.venceEn) || dato.venceEn <= ahora) {
            if (almacen.getItem(ESPACIO) === original) almacen.removeItem(ESPACIO);
            return null;
        }
        return dato.idPedido === idPedido && almacen.getItem(ESPACIO) === original ? datos : null;
    } catch {
        return null;
    }
};

/** YYYY-MM-DD en hora de Argentina: retiro = hoy, envío = hoy + 3 días. */
export const entregaEstimada = (envio: boolean, hoy = new Date()): string => {
    const fecha = new Date(hoy.getTime() + (envio ? DIAS_DE_ENVIO : 0) * 86_400_000);
    return fecha.toLocaleDateString("en-CA", { timeZone: "America/Argentina/Buenos_Aires" });
};
