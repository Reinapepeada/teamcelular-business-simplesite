import { CHARGING_PORT_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import {
  MODEL_PRICES_CONFIRMED_ON,
  MODEL_SCREEN_PRICES_PERIOD,
  formatPriceMonth,
  type BrandChargedPrice,
} from "@/lib/modelScreenPrices";
import { formatArsPrice, otherPaymentsLabel } from "@/lib/repairPrices";

/**
 * Marcas con pocas órdenes: una sola tabla con la reparación en cada fila.
 * Como en las tablas por modelo de las guías de marca, cada fila es el último precio cobrado en una
 * orden cerrada, así que va como "desde" y con su mes.
 */
export default function BrandChargedPriceTable({ brand, prices }: { brand: string; prices: BrandChargedPrice[] }) {
  if (prices.length === 0) return null;

  return (
    <section id="precios-cobrados" className="scroll-mt-24">
      <div>
        <h2 className="tc-heading !text-[clamp(1.5rem,3.5vw,2.25rem)]">¿Cuánto sale reparar un {brand}?</h2>
        <p className="tc-body mt-4 max-w-3xl">
          Último precio cobrado en Team Celular por modelo y reparación, en trabajos terminados
          de {MODEL_SCREEN_PRICES_PERIOD}. Es un valor de referencia &quot;desde&quot;: la calidad
          del repuesto y el stock pueden cambiarlo, y te confirmamos el número antes de reparar. Precios vigentes, confirmados por el
          taller el {MODEL_PRICES_CONFIRMED_ON}.
        </p>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-[16px]">
          <caption className="sr-only">
            Precios cobrados por reparaciones de {brand} en CABA, {MODEL_SCREEN_PRICES_PERIOD}
          </caption>
          <thead>
            <tr className="border-y border-tc-smoke">
              <th scope="col" className="py-3 pr-4 font-semibold text-tc-silk">Modelo</th>
              <th scope="col" className="py-3 pr-4 font-semibold text-tc-silk">Reparación</th>
              <th scope="col" className="py-3 pr-4 font-semibold text-tc-silk">Desde, en efectivo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tc-smoke">
            {prices.map((row) => (
              <tr key={`${row.model}-${row.service}`}>
                <th scope="row" className="py-3 pr-4 font-semibold text-tc-silk">{row.model}</th>
                <td className="py-3 pr-4 text-tc-ash">Cambio de {row.service}</td>
                <td className="py-3 pr-4 font-semibold tabular-nums text-tc-link">{formatArsPrice(row.from)}<span className="block whitespace-pre-line text-xs font-normal text-tc-ash">{otherPaymentsLabel(row.from, row.from, "3 cuotas sin interés")}</span><span className="block text-xs font-normal text-tc-ash">{formatPriceMonth(row.month)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-tc-smoke pt-4 text-sm leading-6 text-tc-ash">
        Si tu modelo no figura, pedinos el presupuesto por WhatsApp. {CHARGING_PORT_WARRANTY_MESSAGE}
      </p>
    </section>
  );
}
