import { CHARGING_PORT_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import {
  MODEL_PRICES_CONFIRMED_ON,
  MODEL_SCREEN_PRICES_PERIOD,
  formatPriceMonth,
  type BrandChargedPrice,
} from "@/lib/modelScreenPrices";
import { formatArsPrice } from "@/lib/repairPrices";

/**
 * Marcas con pocas órdenes: una sola tabla con la reparación en cada fila.
 * Como en las tablas por modelo de las guías de marca, cada fila es el último precio cobrado en una
 * orden cerrada, así que va como "desde" y con su mes.
 */
export default function BrandChargedPriceTable({ brand, prices }: { brand: string; prices: BrandChargedPrice[] }) {
  if (prices.length === 0) return null;

  return (
    <section id="precios-cobrados" className="scroll-mt-24 rounded-[28px] bg-tc-charcoal">
      <div className="border-b border-tc-smoke px-8 py-5">
        <h2 className="text-2xl font-semibold text-tc-silk">¿Cuánto sale reparar un {brand}?</h2>
        <p className="mt-1 text-[0.95rem] text-tc-ash">
          Último precio cobrado en Team Celular por modelo y reparación, en trabajos terminados
          de {MODEL_SCREEN_PRICES_PERIOD}. Es un valor de referencia &quot;desde&quot;: la calidad
          del repuesto y el stock pueden cambiarlo, y te confirmamos el número antes de reparar. Precios vigentes, confirmados por el
          taller el {MODEL_PRICES_CONFIRMED_ON}.
        </p>
      </div>
      <div className="overflow-x-auto px-6 py-2">
        <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
          <caption className="sr-only">
            Precios cobrados por reparaciones de {brand} en CABA, {MODEL_SCREEN_PRICES_PERIOD}
          </caption>
          <thead>
            <tr className="border-b border-tc-smoke">
              <th scope="col" className="py-3 pr-4 font-semibold text-tc-silk">Modelo</th>
              <th scope="col" className="py-3 pr-4 font-semibold text-tc-silk">Reparación</th>
              <th scope="col" className="py-3 pr-4 font-semibold text-tc-silk">Desde (ARS)</th>
              <th scope="col" className="py-3 font-semibold text-tc-silk">Dato de</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tc-smoke">
            {prices.map((row) => (
              <tr key={`${row.model}-${row.service}`}>
                <th scope="row" className="py-3 pr-4 font-semibold text-tc-silk">{row.model}</th>
                <td className="py-3 pr-4 text-tc-ash">Cambio de {row.service}</td>
                <td className="py-3 pr-4 font-semibold tabular-nums text-tc-link">{formatArsPrice(row.from)}</td>
                <td className="py-3 text-tc-ash">{formatPriceMonth(row.month)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="px-8 pb-6 pt-2 text-sm leading-6 text-tc-ash">
        Si tu modelo no figura, pedinos el presupuesto por WhatsApp. {CHARGING_PORT_WARRANTY_MESSAGE}
      </p>
    </section>
  );
}
