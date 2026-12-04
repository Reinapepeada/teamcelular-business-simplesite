"use client";

import { useState } from "react";

interface BranchMapProps {
  /** Full street address, e.g. "Amenabar 2032, Belgrano, CABA". */
  address: string;
  /** Branch name, used for the iframe accessible title. */
  name: string;
  className?: string;
}

export default function BranchMap({ address, name, className = "" }: BranchMapProps) {
  const [opened, setOpened] = useState(false);
  const query = encodeURIComponent(address);

  return (
    <details onToggle={(event) => { if (event.currentTarget.open) setOpened(true); }}
      className={`overflow-hidden rounded-2xl border border-tc-graphite ${className}`}>
      <summary className="tc-link min-h-11 cursor-pointer px-4 py-3">Ver mapa de {name}</summary>
      {opened && (
        <iframe src={`https://www.google.com/maps?q=${query}&output=embed`} title={`Mapa de ${name}`} width="100%" height="320"
          allowFullScreen referrerPolicy="no-referrer-when-downgrade" className="block w-full border-0" />
      )}
      <noscript><a className="tc-link px-4" href={`https://www.google.com/maps/search/?api=1&query=${query}`}>Abrir en Google Maps</a></noscript>
    </details>
  );
}
