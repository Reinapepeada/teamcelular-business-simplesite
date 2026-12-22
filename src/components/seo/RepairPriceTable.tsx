import Link from "next/link";
import { formatArsPrice, type RepairPrice } from "@/lib/repairPrices";
import { SCREEN_BATTERY_TIMING_MESSAGE } from "@/lib/copyStandards";

export default function RepairPriceTable({
  brand,
  prices,
  updatedLabel,
  title,
  timingText = SCREEN_BATTERY_TIMING_MESSAGE,
  singlePriceColumn = false,
  showIntroduction = true,
}: {
  brand: string;
  prices: RepairPrice[];
  updatedLabel: string;
  title?: string;
  timingText?: string;
  singlePriceColumn?: boolean;
  showIntroduction?: boolean;
}) {
  return (
    <section className="w-full">
      <h2 className="text-2xl font-bold tracking-tight text-tc-charcoal dark:text-tc-paper md:text-3xl">
        {title ?? `¿Cuánto sale reparar un ${brand} en CABA?`}
      </h2>
      {showIntroduction && <p className="mt-3 max-w-3xl text-[15px] leading-7 text-tc-graphite dark:text-tc-ash">
        Precios de mostrador de Team Celular, Paraguay 2451 Recoleta y Amenábar
        2032 Belgrano. El valor final depende del modelo y de la calidad del
        repuesto. Antes de aprobar, confirmá qué repuesto, colocación y pruebas
        cubre el presupuesto.
      </p>}

      {!singlePriceColumn && <p className="mt-4 text-sm text-tc-ash sm:hidden">Deslizá la tabla para ver todos los precios.</p>}
      <div className="mt-6 overflow-x-auto" role="region" aria-label={`Precios de reparación de ${brand}`} tabIndex={singlePriceColumn ? undefined : 0}>
        <table className={`w-full border-collapse text-left text-sm ${singlePriceColumn ? "table-fixed" : "min-w-[34rem]"}`}>
          <caption className="sr-only">
            Precios de reparación de {brand} en CABA, actualizados{singlePriceColumn ? ": " : " el "}
            {updatedLabel}
          </caption>
          <thead>
            <tr className="border-b border-tc-line dark:border-tc-graphite">
              <th scope="col" className={`py-3 pr-4 font-semibold text-tc-charcoal dark:text-tc-paper ${singlePriceColumn ? "w-[55%]" : ""}`}>
                Reparación
              </th>
              <th scope="col" className="py-3 pr-4 font-semibold text-tc-charcoal dark:text-tc-paper">
                {singlePriceColumn ? "Precio publicado" : "Desde"}
              </th>
              {!singlePriceColumn && <th scope="col" className="py-3 font-semibold text-tc-charcoal dark:text-tc-paper">
                Hasta
              </th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-tc-mist dark:divide-tc-smoke">
            {prices.map((price) => (
              <tr key={price.name}>
                <td className={`py-3 pr-4 text-tc-graphite dark:text-tc-ash ${singlePriceColumn ? "break-words" : ""}`}>
                  {price.href ? (
                    <Link href={price.href} className="underline decoration-tc-steel/60 underline-offset-4 transition hover:text-tc-link-ink dark:hover:text-tc-link">
                      {price.name}
                    </Link>
                  ) : (
                    price.name
                  )}
                </td>
                <td className="py-3 pr-4 font-semibold tabular-nums text-tc-charcoal dark:text-tc-paper">
                  {singlePriceColumn && price.from !== price.to ? (
                    <><span className="block">Desde <span className="block whitespace-nowrap">{formatArsPrice(price.from)}</span></span>{" "}<span className="mt-1 block">hasta <span className="block whitespace-nowrap">{formatArsPrice(price.to)}</span></span></>
                  ) : formatArsPrice(price.from)}
                </td>
                {!singlePriceColumn && <td className="py-3 font-semibold tabular-nums text-tc-charcoal dark:text-tc-paper">
                  {formatArsPrice(price.to)}
                </td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-[13px] text-tc-graphite dark:text-tc-ash">
        {singlePriceColumn ? "Precios actualizados: " : "Precios actualizados el "}{updatedLabel}. {timingText}
      </p>
    </section>
  );
}
