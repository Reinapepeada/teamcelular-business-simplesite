import Link from "next/link";
import { formatArsPrice, otherPaymentsLabel, type RepairPrice } from "@/lib/repairPrices";
import { PRICE_REFERENCE_MESSAGE, SCREEN_BATTERY_TIMING_MESSAGE } from "@/lib/copyStandards";
import { IPHONE_PAYMENT_MESSAGE, IPHONE_PRICES_UPDATED } from "@/app/(site)/reparaciones/iphone/iphoneModels";

export default function RepairPriceTable({
  brand,
  prices,
  updatedLabel,
  title,
  timingText = SCREEN_BATTERY_TIMING_MESSAGE,
  showIntroduction = true,
}: {
  brand: string;
  prices: RepairPrice[];
  updatedLabel: string;
  title?: string;
  timingText?: string;
  showIntroduction?: boolean;
}) {
  return (
    <section className="w-full">
      <h2 className="tc-heading">
        {title ?? `¿Cuánto sale reparar un ${brand} en CABA?`}
      </h2>
      {showIntroduction && <p className="mt-3 max-w-3xl text-[15px] leading-7 text-tc-graphite dark:text-tc-ash">
        Precios de mostrador de Team Celular, Paraguay 2451 Recoleta y Amenábar
        2032 Belgrano. El valor final depende del modelo y de la calidad del
        repuesto. Antes de aprobar, confirmá qué repuesto, colocación y pruebas
        cubre el presupuesto.
      </p>}

      <div className="mt-6 overflow-x-auto" role="region" aria-label={`Precios de reparación de ${brand}`}>
        <table className="w-full table-fixed border-collapse text-left text-[16px]">
          <caption className="sr-only">
            Precios de reparación de {brand} en CABA, actualizados: {updatedLabel}
          </caption>
          <thead>
            <tr className="border-b border-tc-line dark:border-tc-graphite">
              <th scope="col" className="w-[55%] py-3 pr-4 font-semibold text-tc-charcoal dark:text-tc-paper">
                Reparación
              </th>
              <th scope="col" className="py-3 pr-4 font-semibold text-tc-charcoal dark:text-tc-paper">
                Precio en efectivo
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tc-mist dark:divide-tc-smoke">
            {prices.map((price) => (
              <tr key={price.name}>
                <td className="break-words py-3 pr-4 text-tc-graphite dark:text-tc-ash">
                  {price.href ? (
                    <Link href={price.href} className="underline decoration-tc-steel/60 underline-offset-4 transition hover:text-tc-link-ink dark:hover:text-tc-link">
                      {price.name}
                    </Link>
                  ) : (
                    price.name
                  )}
                </td>
                <td className="py-3 pr-4 font-semibold tabular-nums text-tc-charcoal dark:text-tc-paper">
                  {price.from !== price.to ? (
                    <><span className="whitespace-nowrap">{formatArsPrice(price.from)}</span> a <span className="whitespace-nowrap">{formatArsPrice(price.to)}</span></>
                  ) : formatArsPrice(price.from)}
                  <span className="block whitespace-pre-line text-[13px] font-normal text-tc-graphite dark:text-tc-ash">{otherPaymentsLabel(price.from, price.to)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-[13px] text-tc-graphite dark:text-tc-ash">
        {PRICE_REFERENCE_MESSAGE} Precios actualizados: {updatedLabel}. {timingText}
        {prices.some((price) => price.name.includes("iPhone")) && ` ${IPHONE_PAYMENT_MESSAGE} iPhone actualizados el ${IPHONE_PRICES_UPDATED}.`}
      </p>
    </section>
  );
}
