"use client";

import { useState } from "react";
import Chips, { ToolCard } from "@/components/guides/Chips";

export type AdvisorOption = { label: string; heading: string; body: string };

/**
 * Elegís una opción y muestra qué corresponde. Los datos llegan de la página, que también los lista en una tabla.
 * Todas las respuestas van en el HTML y solo se ve la elegida: así los buscadores leen todas.
 */
export default function ChoiceAdvisor({ title, legend, name, options }: {
  title: string;
  legend: string;
  name: string;
  options: AdvisorOption[];
}) {
  const [index, setIndex] = useState(0);

  return (
    <ToolCard
      title={title}
      result={options.map((option, position) => (
        <div key={option.label} hidden={position !== index} className="space-y-2">
          <p className="text-xl font-semibold text-tc-silk">{option.heading}</p>
          <p>{option.body}</p>
        </div>
      ))}
    >
      <Chips legend={legend} name={name} options={options.map((item, value) => ({ value, label: item.label }))} value={index} onChange={setIndex} />
    </ToolCard>
  );
}
