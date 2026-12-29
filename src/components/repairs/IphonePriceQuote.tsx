"use client";

import { useState } from "react";
import { IPHONE_MODELS } from "@/app/(site)/reparaciones/iphone/iphoneModels";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import IphonePaymentOptions, { batteryPaymentOptions, screenPaymentOptions } from "@/components/repairs/IphonePaymentOptions";

export default function IphonePriceQuote() {
  const [modelSlug, setModelSlug] = useState("");
  const model = IPHONE_MODELS.find((item) => item.slug === modelSlug);

  return (
    <div className="space-y-5 px-6 py-6 md:px-8">
      <div className="max-w-md">
        <label htmlFor="iphone-price-model" className="mb-2 block text-base font-semibold text-tc-paper">
          Elegí tu modelo de iPhone
        </label>
        <select
          id="iphone-price-model"
          value={modelSlug}
          onChange={(event) => setModelSlug(event.target.value)}
          className="min-h-12 w-full rounded-xl border border-tc-paper/25 bg-tc-canvas px-4 py-3 text-base text-tc-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tc-action"
        >
          <option value="">Seleccionar modelo</option>
          {IPHONE_MODELS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
        <p className="mt-2 text-sm leading-6 text-tc-ash">
          Si no sabés cuál es: Ajustes → General → Información → Nombre del modelo.
        </p>
      </div>
      {model && (
        <div className="space-y-5" aria-live="polite">
          <div className="grid gap-4 md:grid-cols-2">
            {([
              ["Cambio de pantalla", screenPaymentOptions(model)],
              ["Cambio de batería", batteryPaymentOptions(model)],
              ["Puerto de carga", [{ name: "Flex de carga", cash: model.chargingFlex }]],
            ] as const).map(([label, options]) => (
              <div key={label} className="rounded-2xl bg-tc-canvas/25 p-5 text-tc-paper">
                <p className="mb-3 text-sm text-tc-ash">{label} · {model.name}</p>
                {options.length ? <IphonePaymentOptions options={[...options]} mutedClassName="text-tc-ash" /> : <p className="text-2xl font-semibold">Consultar</p>}
              </div>
            ))}
          </div>
          <BranchWhatsAppButton
            ctaName={`iphone_model_price_${model.slug}`}
            ctaLocation="iphone_guide_prices"
            className="tc-btn tc-btn-primary"
            message={`Hola Team Celular, quiero confirmar precio y stock para mi ${model.name}.\n¿Qué calidad de repuesto ofrecen y cuál es el precio final con colocación, pruebas y garantía?\nFalla: `}
          >
            Consultar precio y stock de mi {model.name}
          </BranchWhatsAppButton>
        </div>
      )}
    </div>
  );
}
