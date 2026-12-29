"use client";

import { useHydrated } from "@/hooks/use-hydrated";
import { isBranchOpen } from "@/lib/branchHours";

/** Cuándo contestamos por WhatsApp; con el local cerrado invita a escribir igual. */
export default function ReplyNotice() {
  const closed = useHydrated() && !isBranchOpen();

  return (
    // Alto fijo de dos renglones en el teléfono: el cambio de texto no mueve la página.
    // data-nosnippet: el texto depende de la hora y Google no debe citarlo.
    <div data-nosnippet className="min-h-12 text-[15px] leading-6 text-tc-silk sm:min-h-6">
      {closed
        ? "Escribinos igual aunque esté cerrado: te respondemos en las 2 horas después de abrir."
        : "Respondemos por WhatsApp en hasta 2 horas hábiles."}
    </div>
  );
}
