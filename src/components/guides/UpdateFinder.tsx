"use client";

import { useState } from "react";
import BandTable from "@/components/guides/BandTable";
import { useHydrated } from "@/hooks/use-hydrated";
import { supportStatus } from "@/lib/guideTools";
import { SUPPORT_READ_MONTH, SUPPORT_ROWS, supportEndLabel, type SupportRow } from "@/lib/supportData";

// Texto de color sobre la banda clara: sin fondo, como los estados de stock.
const STATUS = {
  vencido: { text: "Terminó en", color: "text-tc-danger-ink" },
  "ultimo-anio": { text: "Termina en", color: "text-tc-warning-ink" },
  vigente: { text: "Hasta", color: "text-tc-success-ink" },
};

function Status({ row, today }: { row: SupportRow; today: string }) {
  if (!row.end) return <span>{row.note}</span>;
  const status = STATUS[supportStatus(row.end, today)];
  return <span className={`font-semibold ${status.color}`}>{status.text} {supportEndLabel(row.end)}</span>;
}

export default function UpdateFinder() {
  const [query, setQuery] = useState("");
  // El HTML sale con el mes en que se leyeron las fechas; el navegador lo actualiza al de hoy.
  const today = useHydrated() ? new Date().toISOString().slice(0, 7) : SUPPORT_READ_MONTH;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const rows = SUPPORT_ROWS.filter((row) => words.every((word) => row.model.toLowerCase().includes(word)));

  return (
    <div className="space-y-4">
      <label className="block text-sm">
        Escribí tu modelo
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Por ejemplo: S22, A53, iPhone 11" className="mt-2 block min-h-11 w-full rounded-xl border border-tc-steel bg-tc-paper px-3 text-base text-tc-charcoal placeholder:text-tc-graphite focus-visible:outline focus-visible:outline-2 focus-visible:outline-tc-link-ink" />
      </label>
      <p className="text-sm" aria-live="polite">{rows.length} {rows.length === 1 ? "resultado" : "resultados"}{rows.length > 6 ? ". Deslizá la lista para verlos todos." : "."}</p>
      <div className="max-h-[26rem] overflow-y-auto">
        {rows.length
          ? <BandTable caption="Fin de los parches de seguridad por modelo" columns={["Modelo", "Parches de seguridad"]} rows={rows.map((row) => [row.model, <Status key="status" row={row} today={today} />])} />
          : <p>No tenemos una fecha publicada para ese modelo. Mirá más abajo cómo ver el último parche que recibió.</p>}
      </div>
    </div>
  );
}
