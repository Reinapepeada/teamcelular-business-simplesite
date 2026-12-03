"use client";

import { useState, type ReactNode } from "react";
import Chips, { ToolCard } from "@/components/guides/Chips";

/**
 * Elegís una opción y muestra su panel. A diferencia de ChoiceAdvisor, todos los
 * paneles van en el HTML y el resto queda oculto: la página no los repite en una tabla.
 */
export default function ChoicePanels({ title, legend, name, options }: {
  title: string;
  legend: string;
  name: string;
  options: { label: string; panel: ReactNode }[];
}) {
  const [index, setIndex] = useState(0);

  return (
    <ToolCard
      title={title}
      result={options.map((option, position) => (
        <div key={option.label} hidden={position !== index} className="space-y-4">{option.panel}</div>
      ))}
    >
      <Chips legend={legend} name={name} options={options.map((option, value) => ({ value, label: option.label }))} value={index} onChange={setIndex} />
    </ToolCard>
  );
}
