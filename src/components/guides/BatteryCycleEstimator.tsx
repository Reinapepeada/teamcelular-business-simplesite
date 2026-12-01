"use client";

import { useState } from "react";
import Chips, { ToolCard } from "@/components/guides/Chips";
import { estimatedCycles } from "@/lib/guideTools";

const YEARS = [1, 2, 3, 4, 5].map((value) => ({ value, label: value === 1 ? "1 año" : `${value} años` }));
const DAILY = [
  { value: 50, label: "Media carga" },
  { value: 100, label: "Una carga" },
  { value: 150, label: "Una y media" },
  { value: 200, label: "Dos cargas" },
];
const RATED = [
  { value: 500, label: "500 · iPhone 14 o anterior" },
  { value: 800, label: "800 · mínimo europeo" },
  { value: 1000, label: "1.000 · iPhone 15 o posterior" },
];

export default function BatteryCycleEstimator() {
  const [years, setYears] = useState(1);
  const [daily, setDaily] = useState(100);
  const [rated, setRated] = useState(500);
  const cycles = estimatedCycles(years, daily);
  const monthsLeft = Math.round(((rated - cycles) / ((365 * daily) / 100)) * 12);

  return (
    <ToolCard
      title="Calculá cuántos ciclos lleva tu batería"
      result={<>
        <p className="text-3xl font-semibold text-[#f5f5f7]">≈ {cycles.toLocaleString("es-AR")} ciclos</p>
        <p>
          {cycles >= rated
            ? `Ya pasaste los ${rated.toLocaleString("es-AR")} ciclos para los que el fabricante promete 80 % de capacidad. Si no llegás a la noche, toca revisar la batería.`
            : `A este ritmo llegás a los ${rated.toLocaleString("es-AR")} ciclos de diseño en ${monthsLeft === 1 ? "1 mes" : `${monthsLeft} meses`}.`}
        </p>
        <p className="text-sm text-[#a1a1a6]">Es una cuenta con tus respuestas, no una medición. Si tu modelo muestra los ciclos en Ajustes &gt; Batería, ese número manda.</p>
      </>}
    >
      <Chips legend="¿Hace cuánto lo usás?" name="ciclos-anios" options={YEARS} value={years} onChange={setYears} />
      <Chips legend="¿Cuánta batería gastás por día?" name="ciclos-uso" options={DAILY} value={daily} onChange={setDaily} />
      <Chips legend="Ciclos de diseño de tu modelo" name="ciclos-diseno" options={RATED} value={rated} onChange={setRated} />
    </ToolCard>
  );
}
