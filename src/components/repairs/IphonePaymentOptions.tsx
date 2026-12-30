import { formatArs, paymentPrices, type IphoneModelPrice } from "@/app/(site)/reparaciones/iphone/iphoneModels";

export type PaymentOption = { name: string; cash: number };

export function screenPaymentOptions(model: IphoneModelPrice): PaymentOption[] {
  return [
    ...(model.screenAlternative ? [{ name: `Pantalla ${model.screenAlternative.quality}`, cash: model.screenAlternative.price }] : []),
    ...(model.screen !== null ? [{ name: `Pantalla ${model.screenQuality}`, cash: model.screen }] : []),
  ];
}

export function batteryPaymentOptions(model: IphoneModelPrice): PaymentOption[] {
  return [
    ...(model.battery !== null ? [{ name: "Batería económica", cash: model.battery }] : []),
    ...(model.batteryAmpsentrix ? [{ name: "Batería Ampsentrix", cash: model.batteryAmpsentrix }] : []),
  ];
}

/** Lo que sale cada opción según cómo se paga. */
export default function IphonePaymentOptions({ options, mutedClassName }: { options: PaymentOption[]; mutedClassName: string }) {
  return (
    <ul className="space-y-4">
      {options.map(({ name, cash }) => {
        const prices = paymentPrices(cash);
        return (
          <li key={name}>
            <p className="text-[15px] font-semibold">{name}</p>
            <dl className="mt-1 grid grid-cols-3 gap-3">
              {([["Efectivo", prices.cash], ["Transferencia", prices.transfer], ["3 cuotas sin interés", prices.installments]] as const).map(([label, value]) => (
                <div key={label}>
                  <dt className={`text-[13px] leading-5 ${mutedClassName}`}>{label}</dt>{" "}
                  <dd className="text-[15px] font-semibold tabular-nums">{formatArs(value)}</dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ul>
  );
}
