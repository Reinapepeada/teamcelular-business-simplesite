import { DELIVERY_LABELS, DELIVERY_TIMES, WORKSHOP_PERIOD } from "@/lib/workshopStats";

export default function DeliveryTimes({ repair }: { repair: keyof typeof DELIVERY_LABELS }) {
  return (
    <section className="tc-section" aria-labelledby="plazos-reales">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 id="plazos-reales" className="tc-heading">Vení antes de las 13</h2>
          <p className="tc-body mt-5">
            Así entregamos los {DELIVERY_LABELS[repair]} que entraron antes de esa hora. Más tarde, es menos probable que salga en el día.
          </p>
          <p className="mt-4 text-[15px] leading-6 text-tc-ash">
            Valores aproximados. Órdenes finalizadas de Team Celular {WORKSHOP_PERIOD}, en días corridos, desde que ingresa el equipo
            hasta que se entrega. Tu plazo te lo confirmamos al cotizar.
          </p>
        </div>
        <ul className="divide-y divide-tc-smoke self-start rounded-[28px] bg-tc-charcoal px-5 py-2 sm:px-7">
          {DELIVERY_TIMES.map(({ outOfTen, when }) => (
            <li key={when} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
              <span className="text-2xl font-semibold text-tc-silk sm:text-4xl">{outOfTen} de cada 10</span>
              <span className="text-[17px] text-tc-ash">{when}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
