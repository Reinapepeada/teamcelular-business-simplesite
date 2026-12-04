import type { ReactNode } from "react";

/**
 * Logo de la marca en la esquina de la cabecera de su guía. Es decorativo: el H1 ya
 * la nombra. Va en posición absoluta para no bajar el selector de modelo en un
 * teléfono; el contenedor lleva `relative` y deja libre ese ancho a la derecha.
 */
export default function BrandMark({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="absolute -top-2.5 right-0 !mt-0 grid h-10 min-w-[2.5rem] place-items-center rounded-xl bg-tc-charcoal px-2 text-[22px] text-tc-silk lg:top-0 lg:h-28 lg:min-w-[7rem] lg:rounded-[28px] lg:px-6 lg:text-[56px]"
    >
      {children}
    </span>
  );
}
