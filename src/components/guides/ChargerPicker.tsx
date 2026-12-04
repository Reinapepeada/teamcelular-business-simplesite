"use client";

import { useState } from "react";
import { ToolCard } from "@/components/guides/Chips";
import { CHARGER_ROWS } from "@/lib/chargerData";

const BRANDS = [...new Set(CHARGER_ROWS.map((row) => row.brand))];

export default function ChargerPicker() {
  const [model, setModel] = useState(CHARGER_ROWS[2].model);
  const row = CHARGER_ROWS.find((item) => item.model === model)!;

  return (
    <ToolCard
      title="Buscá tu celular"
      result={<>
        <p className="text-3xl font-semibold text-tc-silk">{row.watts} W</p>
        <p>
          {row.included
            ? `Ya viene con el cargador que necesita. En la caja trae ${row.box}. Si lo reemplazás, buscá los mismos vatios.`
            : `Buscá un cargador ${row.label}. La caja del celular viene ${row.box}.`}
        </p>
        <p className="text-sm text-tc-ash">Un cargador de más vatios también sirve: el celular toma solo lo que acepta.</p>
      </>}
    >
      <label className="block text-sm text-tc-ash">
        Modelo
        <select value={model} onChange={(event) => setModel(event.target.value)} className="mt-2 block min-h-11 w-full rounded-xl bg-tc-smoke px-3 text-base text-tc-silk focus-visible:outline focus-visible:outline-2 focus-visible:outline-tc-link">
          {BRANDS.map((brand) => (
            <optgroup key={brand} label={brand}>
              {CHARGER_ROWS.filter((item) => item.brand === brand).map((item) => <option key={item.model}>{item.model}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
    </ToolCard>
  );
}
