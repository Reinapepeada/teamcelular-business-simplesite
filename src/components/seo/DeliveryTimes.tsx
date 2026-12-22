import { DELIVERY_TIMES, WORKSHOP_PERIOD } from "@/lib/workshopStats";

export default function DeliveryTimes({ repair }: { repair: keyof typeof DELIVERY_TIMES }) {
  const { label, rows } = DELIVERY_TIMES[repair];
  return (
    <section className="tc-section" aria-labelledby="plazos-reales">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 id="plazos-reales" className="tc-heading">Vení antes de las 14</h2>
          <p className="tc-body mt-5">
            De los {label} que entraron antes de esa hora, entregamos el {rows[0].sameDay} % el mismo día. Desde las 16, el{" "}
            {rows[2].sameDay} %.
          </p>
          <p className="mt-4 text-[15px] leading-6 text-tc-ash">
            Órdenes finalizadas de Team Celular {WORKSHOP_PERIOD}, en días corridos. Cuenta desde que ingresa el equipo hasta que se
            entrega la orden, con la espera del repuesto y del retiro. No es una promesa: tu plazo te lo confirmamos al cotizar.
          </p>
        </div>
        <div className="rounded-[28px] bg-tc-charcoal px-5 py-2 sm:px-7">
          <table className="w-full text-left tabular-nums">
            <caption className="sr-only">Porcentaje acumulado de {label} entregados según la hora de ingreso</caption>
            <thead className="text-sm text-tc-ash">
              <tr>
                <th scope="col" className="py-4 pr-3 font-normal">Entró</th>
                <th scope="col" className="py-4 pr-3 font-normal">Mismo día</th>
                <th scope="col" className="py-4 pr-3 font-normal">Hasta 1 día</th>
                <th scope="col" className="py-4 font-normal">Hasta 3 días</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tc-smoke border-t border-tc-smoke">
              {rows.map((row) => (
                <tr key={row.arrival}>
                  <th scope="row" className="py-5 pr-3 text-[15px] font-normal text-tc-ash sm:text-[17px]">{row.arrival}</th>
                  <td className="whitespace-nowrap py-5 pr-3 text-2xl font-semibold text-tc-silk sm:text-4xl">{row.sameDay} %</td>
                  <td className="whitespace-nowrap py-5 pr-3 text-[17px] text-tc-ash">{row.nextDay} %</td>
                  <td className="whitespace-nowrap py-5 text-[17px] text-tc-ash">{row.threeDays} %</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
