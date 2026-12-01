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

/** Estado del soporte de software de un modelo durante `year`. */
export function supportStatus(endYear: number, year = 2027): SupportStatus {
  if (endYear < year) return "vencido";
  return endYear === year ? "ultimo-anio" : "vigente";
}
