/** Cálculos de las herramientas de las guías informativas. Sin React: se prueban solos. */

/** Tensión nominal de una celda de litio; es la que usan las aerolíneas para pasar mAh a Wh. */
export const CELL_VOLTS = 3.7;

export const wattHours = (mAh: number, volts = CELL_VOLTS) => (mAh * volts) / 1000;

/**
 * Parte de los mAh del power bank que llega al celular. Anker (julio de 2026)
 * informa 6.000 a 6.500 mAh útiles por cada 10.000 de etiqueta: el resto se
 * pierde al subir la tensión de 3,7 V a 5 V, en el circuito y en calor.
 */
export const POWER_BANK_EFFICIENCY = { low: 0.6, high: 0.65 };

/** Cargas completas de un celular con un power bank, con un decimal y sin redondear hacia arriba. */
export function powerBankCharges(bankMah: number, phoneMah: number) {
  const charges = (ratio: number) => Math.floor((bankMah * ratio * 10) / phoneMah) / 10;
  return { low: charges(POWER_BANK_EFFICIENCY.low), high: charges(POWER_BANK_EFFICIENCY.high) };
}

/** Límite por unidad en cabina sin pedir permiso a la aerolínea. */
export const FLIGHT_WH_LIMIT = 100;

/**
 * Ciclos de carga estimados. Un ciclo es gastar el 100 % de la capacidad,
 * aunque sea en varias cargas parciales: dos días al 50 % suman un ciclo.
 */
export const estimatedCycles = (years: number, percentPerDay: number) =>
  Math.round((years * 365 * percentPerDay) / 100);

export type SupportStatus = "vencido" | "ultimo-anio" | "vigente";

/** Meses desde el año 0. Con solo el año ("2027"), el soporte llega hasta diciembre. */
const monthIndex = (date: string) => Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7) || 12);

/** Estado del soporte de software en el mes `today` ("AAAA-MM"); `end` es "AAAA-MM" o "AAAA". */
export function supportStatus(end: string, today: string): SupportStatus {
  const monthsLeft = monthIndex(end) - monthIndex(today);
  if (monthsLeft < 0) return "vencido";
  return monthsLeft <= 12 ? "ultimo-anio" : "vigente";
}
