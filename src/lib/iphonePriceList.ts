import {
  IPHONE_MODELS,
  IPHONE_PRICES_UPDATED_ISO,
  paymentPrices,
  type IphoneModelPrice,
} from "@/app/(site)/reparaciones/iphone/iphoneModels";
import { PRICE_REFERENCE_MESSAGE } from "@/lib/copyStandards";

function prices(cash: number) {
  const { transfer, installments } = paymentPrices(cash);
  return { efectivo: cash, transferencia: transfer, tarjeta: installments };
}

function jobs(model: IphoneModelPrice) {
  const screenJob = (quality: string) => `pantalla_${quality.toLowerCase().replace(" ", "_")}`;
  const entries: [string, number | null | undefined][] = [
    [screenJob(model.screenQuality), model.screen],
    [screenJob(model.screenAlternative?.quality ?? ""), model.screenAlternative?.price],
    ["bateria_economica", model.battery],
    ["bateria_ampsentrix", model.batteryAmpsentrix],
    ["flex_carga", model.chargingFlex],
  ];
  return Object.fromEntries(
    entries.filter((e): e is [string, number] => typeof e[1] === "number").map(([job, cash]) => [job, prices(cash)]),
  );
}

/** Lista que se publica en /precios/iphone.json y que lee Fido. Solo precios de venta. */
export function iphonePriceList() {
  return {
    version: 1,
    moneda: "ARS",
    actualizado: IPHONE_PRICES_UPDATED_ISO,
    leyenda: PRICE_REFERENCE_MESSAGE,
    modelos: Object.fromEntries(IPHONE_MODELS.map((m) => [m.slug, { nombre: m.name, trabajos: jobs(m) }])),
  };
}
