import type { ReactNode } from "react";

/** Tabla para la banda clara. Scrollea sola en mobile: no ensancha la página. */
export default function BandTable({ caption, columns, rows }: { caption: string; columns: string[]; rows: ReactNode[][] }) {
  return (
    <>
    {columns.length > 2 && <p className="text-sm sm:hidden">Deslizá la tabla hacia los lados para ver todas las columnas.</p>}
    <div role="region" aria-label={caption} tabIndex={0} className="max-w-full overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-tc-link-ink">
      <table className={`w-full border-collapse text-left text-[15px] ${columns.length > 2 ? "min-w-[30rem]" : ""}`}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{columns.map((column) => <th key={column} scope="col" className="border-b border-tc-steel py-2 pr-4 align-bottom text-sm font-semibold">{column}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-tc-line">
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => cellIndex === 0
                ? <th key={cellIndex} scope="row" className="py-3 pr-4 align-top font-semibold">{cell}</th>
                : <td key={cellIndex} className="py-3 pr-4 align-top">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}
