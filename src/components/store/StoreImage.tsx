"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { fotoPublicaDeProducto } from "@/lib/storeCatalog";

const PLACEHOLDER = "/placeholder.jpg";

/**
 * Foto de producto con skeleton mientras carga.
 *
 * Las fotos de la tienda llegan por una ruta firmada que se resuelve después de
 * pintar la página: sin esto el hueco quedaba vacío y la foto aparecía de golpe.
 * El skeleton queda detrás de la imagen: el navegador puede mostrarla sin
 * esperar a la hidratación ni a onLoad. Si falla, queda el placeholder.
 *
 * El padre tiene que ser `relative` (igual que con `fill`).
 */
export default function StoreImage({ src, alt, className = "", onLoad, onError, ...props }: ImageProps & { src: string }) {
    // Se guarda QUÉ foto terminó de cargar: al cambiar de foto (galería,
    // variante) vuelve el skeleton sin tener que resetear nada a mano.
    const [cargada, setCargada] = useState<string | null>(null);
    const [fallida, setFallida] = useState<string | null>(null);
    const [directa, setDirecta] = useState<string | null>(null);
    const original = fallida === src ? PLACEHOLDER : src;
    const fotoPublica = fotoPublicaDeProducto(original);
    const origen = fotoPublica ?? original;
    const sinOptimizar = fotoPublica !== null || props.unoptimized === true || directa === original || original === PLACEHOLDER;
    const solicitud = `${sinOptimizar ? 'directa' : 'optimizada'}:${origen}`;
    const lista = cargada === solicitud;

    function recuperarFoto() {
        if (!sinOptimizar) setDirecta(original);
        else if (original !== PLACEHOLDER) setFallida(src);
        else setCargada(solicitud);
    }

    return (
        <>
            {!lista && (
                <span aria-hidden="true" className="tc-skeleton absolute inset-0" />
            )}
            <Image
                {...props}
                key={solicitud}
                ref={imagen => {
                    // El navegador puede haber recibido el error antes de la hidratación.
                    if (imagen?.complete && imagen.currentSrc && imagen.naturalWidth === 0) recuperarFoto();
                }}
                src={origen}
                alt={alt}
                fetchPriority={props.fetchPriority ?? (props.priority ? "high" : undefined)}
                unoptimized={sinOptimizar}
                className={`${className} transition-transform duration-300`}
                onLoad={event => {
                    setCargada(solicitud);
                    onLoad?.(event);
                }}
                onError={event => {
                    recuperarFoto();
                    onError?.(event);
                }}
            />
        </>
    );
}
