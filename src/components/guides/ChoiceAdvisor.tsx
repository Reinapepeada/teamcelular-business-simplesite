"use client";

import { useState } from "react";
import Chips, { ToolCard } from "@/components/guides/Chips";

export type AdvisorOption = { label: string; heading: string; body: string };

/** Elegís una opción y muestra qué corresponde. Los datos llegan de la página, que también los lista en una tabla. */
export default function ChoiceAdvisor({ title, legend, name, options }: {
  title: string;
  legend: string;
  name: string;
  options: AdvisorOption[];
}) {
  const [index, setIndex] = useState(0);
  const option = options[index];

  return (
    <ToolCard
      title={title}
      result={<>
        <p className="text-xl font-semibold text-[#f5f5f7]">{option.heading}</p>
        <p>{option.body}</p>
      </>}
    >
      <Chips legend={legend} name={name} options={options.map((item, value) => ({ value, label: item.label }))} value={index} onChange={setIndex} />
    </ToolCard>
  );
}
