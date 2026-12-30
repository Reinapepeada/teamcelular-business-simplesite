"use client";

import { useId, useState } from "react";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";

/**
 * Elegís el modelo y muestra el precio de cada reparación, con el botón de consulta ya
 * armado para ese equipo. Recibe los textos resueltos: sirve para cualquier marca.
 */
export default function ModelPriceQuote({ brand, hint, models, ctaPrefix, ctaLocation }: {
  brand: string;
  hint: string;
  models: { name: string; prices: { label: string; value: string | null; note?: string }[] }[];
  ctaPrefix: string;
  ctaLocation: string;
}) {
  const id = useId();
  const [name, setName] = useState("");
  const model = models.find((item) => item.name === name);

  return (
    <div className="space-y-5 px-6 py-6 md:px-8">
      <div className="max-w-md">
        <label htmlFor={id} className="mb-2 block text-base font-semibold text-tc-paper">
          Elegí tu modelo de {brand}
        </label>
        <select
          id={id}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="min-h-12 w-full rounded-xl border border-tc-paper/25 bg-tc-canvas px-4 py-3 text-base text-tc-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tc-action"
        >
          <option value="">Seleccionar modelo</option>
          {models.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
        </select>
        <p className="mt-2 text-sm leading-6 text-tc-ash">{hint}</p>
      </div>
      {model && (
        <div className="space-y-5" aria-live="polite">
          <dl className="max-w-2xl divide-y divide-tc-graphite border-y border-tc-graphite">
            {model.prices.map((price) => (
              <div key={price.label} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-[15px] text-tc-ash">{price.label}</dt>
                <dd className="text-right text-lg font-semibold text-tc-paper tabular-nums">
                  {price.value ?? "Consultar"}
                  {price.note && <span className="block whitespace-pre-line text-xs font-normal text-tc-ash">{price.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <BranchWhatsAppButton
            ctaName={`${ctaPrefix}_${model.name.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`}
            ctaLocation={ctaLocation}
            className="tc-btn tc-btn-primary"
            message={`Hola Team Celular, quiero confirmar precio y stock para mi ${brand} ${model.name}.\n¿Qué calidad de repuesto ofrecen y cuál es el precio final con colocación, pruebas y garantía?\nFalla: `}
          >
            Consultar precio y stock de mi {model.name}
          </BranchWhatsAppButton>
        </div>
      )}
    </div>
  );
}
