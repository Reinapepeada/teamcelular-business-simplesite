import type { ReactNode } from "react";

export type Row = { title: string; text: ReactNode; note?: string };

// Lista del sistema: filas separadas por una línea, con el título a un lado y la explicación al otro.
export default function Rows({ items, stacked = false, className = "" }: {
  readonly items: readonly Row[];
  readonly stacked?: boolean;
  readonly className?: string;
}) {
  return (
    <div className={`divide-y divide-tc-smoke border-y border-tc-smoke ${className}`}>
      {items.map(({ title, text, note }) => (
        <div key={title} className={stacked ? "py-6" : "grid gap-2 py-6 md:grid-cols-[1fr_1.5fr] md:gap-12"}>
          <div>
            <h3 className="tc-subheading">{title}</h3>
            {note && <p className="mt-1 text-[15px] text-tc-link">{note}</p>}
          </div>
          <div className={`tc-body ${stacked ? "mt-2" : ""}`}>{text}</div>
        </div>
      ))}
    </div>
  );
}
