"use client";

import { useId, useState } from "react";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";

export default function RepairPriceInquiry({
  repair,
  symptoms,
  ctaName,
  ctaLocation,
}: {
  repair: string;
  symptoms: string[];
  ctaName: string;
  ctaLocation: string;
}) {
  const id = useId();
  const [model, setModel] = useState("");
  const [symptom, setSymptom] = useState("");
  const message = `Hola Team Celular, quiero confirmar el precio y el stock para ${repair}.\nMarca y modelo: ${model.trim() || "a confirmar"}.\nFalla: ${symptom || "a confirmar"}.\n¿Qué repuesto incluye y cuál es el precio final con colocación, pruebas y garantía?`;

  return (
    <div className="mt-6 space-y-4 rounded-2xl bg-tc-canvas/25 p-5 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-model`} className="mb-2 block text-sm font-semibold text-tc-paper">Marca y modelo</label>
          <input
            id={`${id}-model`}
            type="text"
            value={model}
            maxLength={80}
            onChange={(event) => setModel(event.target.value)}
            placeholder="Ej. Samsung A54 o iPhone 13"
            className="min-h-12 w-full rounded-xl border border-tc-paper/25 bg-tc-canvas px-3 py-3 text-base text-tc-paper placeholder:text-tc-ash focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tc-action"
          />
        </div>
        <div>
          <label htmlFor={`${id}-symptom`} className="mb-2 block text-sm font-semibold text-tc-paper">¿Qué le pasa?</label>
          <select
            id={`${id}-symptom`}
            value={symptom}
            onChange={(event) => setSymptom(event.target.value)}
            className="min-h-12 w-full rounded-xl border border-tc-paper/25 bg-tc-canvas px-3 py-3 text-base text-tc-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tc-action"
          >
            <option value="">Elegir falla</option>
            {symptoms.map((item) => <option key={item} value={item}>{item}</option>)}
            <option value="Otra falla">Otra falla</option>
          </select>
        </div>
      </div>
      <p className="text-sm leading-6 text-tc-ash">Podés completar el modelo y la falla ahora o contárnoslos por WhatsApp.</p>
      <BranchWhatsAppButton
        ctaName={ctaName}
        ctaLocation={ctaLocation}
        message={message}
        className="tc-btn tc-btn-primary w-full sm:w-auto"
      >
        Consultar precio por WhatsApp
      </BranchWhatsAppButton>
      <p className="text-sm leading-6 text-tc-ash">Elegís Recoleta o Belgrano antes de abrir el chat.</p>
    </div>
  );
}
