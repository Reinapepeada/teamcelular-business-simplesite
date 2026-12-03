import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";

export type FaultPanelData = {
  Icon: IconType;
  symptom: string;
  description: string;
  /** Datos duros: etiqueta y valor. */
  facts: string[][];
  next: string;
  link?: { href: string; label: string } | null;
};

// Una imagen por página de reparación enlazada. Son fotos del taller, salvo la de
// pantalla: es una ilustración y el pie lo dice (DESIGN.md). Son recortes de 800×600
// de imágenes que ya estaban en public/images.
const PHOTOS: Record<string, { src: string; alt: string; caption: string }> = {
  "/reparaciones/cambio-pantalla-caba": {
    src: "/images/guias/fallas/pantalla.webp",
    alt: "Ilustración de un celular con el módulo de pantalla separado del marco",
    caption: "Ilustración: el módulo de pantalla se cambia completo.",
  },
  "/reparaciones/cambio-bateria-caba": {
    src: "/images/guias/fallas/bateria.webp",
    alt: "Google Pixel 6 Pro abierto en la mesa del taller, con la pantalla levantada y la batería vieja retirada",
    caption: "Foto del taller: cambio de batería de un Pixel 6 Pro.",
  },
  "/reparaciones/cambio-pin-carga-caba": {
    src: "/images/guias/fallas/pin-de-carga.webp",
    alt: "Placa inferior de un celular abierto y dos extremos de flex, junto al conector montado en placa",
    caption: "Foto del taller: placa inferior de un equipo abierto, con los flex desconectados.",
  },
  "/reparaciones/reparacion-placa-caba": {
    src: "/images/guias/fallas/placa.webp",
    alt: "Técnico de Team Celular inspeccionando una placa de celular bajo el microscopio",
    caption: "Foto del taller: inspección de una placa bajo microscopio.",
  },
  "/reparaciones/cambio-camara-caba": {
    src: "/images/guias/fallas/camara.webp",
    alt: "Interior de un celular con el flex de interconexión conectado a la placa principal, junto a las cámaras",
    caption: "Foto del taller: interior de un equipo abierto, con las cámaras junto a la placa.",
  },
};
PHOTOS["/reparaciones/recuperacion-celular-mojado-caba"] = PHOTOS["/reparaciones/reparacion-placa-caba"];

/** Panel de una falla en el selector de las guías de marca: síntoma, datos, qué hacer y foto de apoyo. */
export default function FaultPanel({ fault }: { fault: FaultPanelData }) {
  const photo = fault.link ? PHOTOS[fault.link.href] : undefined;
  return (
    // En un teléfono va el síntoma, la foto y después el detalle; en escritorio la foto ocupa la columna derecha.
    <div className={`space-y-4 ${photo ? "lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-4 lg:space-y-0" : ""}`}>
      <h3 className="flex items-center gap-3 text-xl font-semibold text-[#f5f5f7]">
        <fault.Icon aria-hidden className="shrink-0 text-[#6aa6ff]" />
        {fault.symptom}
      </h3>
      {photo ? (
        <figure className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {/* unoptimized: el archivo ya viene a medida y no pasa por el optimizador de Vercel, que rechaza transformaciones nuevas (402) con la cuota agotada. */}
          <Image src={photo.src} alt={photo.alt} width={800} height={600} unoptimized className="h-auto w-full rounded-2xl" />
          <figcaption className="mt-2 text-sm leading-5 text-[#86868b]">{photo.caption}</figcaption>
        </figure>
      ) : null}
      <div className="space-y-4">
        <p className="max-w-[65ch] leading-relaxed text-[#a1a1a6]">{fault.description}</p>
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {fault.facts.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-1 max-w-[14rem] text-sm leading-5 text-[#a1a1a6]">{label}</dt>
              <dd className="text-2xl font-semibold tabular-nums text-[#f5f5f7]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="max-w-[65ch] leading-relaxed text-[#f5f5f7]">{fault.next}</p>
        {fault.link ? (
          <Link href={fault.link.href} className="tc-link inline-flex min-h-11 items-center font-semibold">
            {fault.link.label}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
