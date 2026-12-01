/**
 * Potencia de carga por cable que informa cada fabricante. Fuentes leídas el
 * 1 de diciembre de 2026: soporte de Apple (102574), Samsung Newsroom y
 * soporte de Samsung, mi.com/global y las fichas de motorola.com.ar.
 * Solo entran modelos con dato publicado: sin fuente no hay fila.
 */
export type ChargerRow = {
  brand: "iPhone" | "Samsung" | "Xiaomi" | "Motorola";
  model: string;
  watts: number;
  /** Qué tiene que decir la etiqueta del cargador. */
  label: string;
  /** Qué trae la caja del celular, en minúscula: va en medio de una oración. */
  box: string;
  included: boolean;
};

const APPLE_BOX = "con cable USB-C y sin cargador";
const SAMSUNG_BOX = "sin cargador";

export const CHARGER_ROWS: ChargerRow[] = [
  { brand: "iPhone", model: "iPhone 15 y 16", watts: 20, label: "USB-C PD (Apple pide 18 W o más)", box: APPLE_BOX, included: false },
  { brand: "iPhone", model: "iPhone Air y 17e", watts: 20, label: "USB-C PD de 20 W o más", box: APPLE_BOX, included: false },
  { brand: "iPhone", model: "iPhone 17, 17 Pro y 17 Pro Max", watts: 40, label: "USB-C PD de 40 W o más", box: APPLE_BOX, included: false },
  { brand: "iPhone", model: "iPhone 18 Pro y 18 Pro Max", watts: 60, label: "USB-C PD de 60 W", box: APPLE_BOX, included: false },
  { brand: "Samsung", model: "Galaxy A17 5G", watts: 25, label: "USB-C PD con PPS", box: SAMSUNG_BOX, included: false },
  { brand: "Samsung", model: "Galaxy A36, A37, A56 y A57", watts: 45, label: "USB-C PD con PPS", box: SAMSUNG_BOX, included: false },
  { brand: "Samsung", model: "Galaxy S26", watts: 25, label: "USB-C PD con PPS", box: SAMSUNG_BOX, included: false },
  { brand: "Samsung", model: "Galaxy S26+", watts: 45, label: "USB-C PD con PPS", box: SAMSUNG_BOX, included: false },
  { brand: "Samsung", model: "Galaxy S26 Ultra", watts: 60, label: "USB-C PD 3.1 con PPS", box: SAMSUNG_BOX, included: false },
  { brand: "Xiaomi", model: "Redmi Note 15 Pro 5G", watts: 45, label: "USB-C PD de 45 W", box: "con o sin cargador, según el país", included: false },
  { brand: "Motorola", model: "Moto g05 y g06", watts: 10, label: "El de la caja", box: "cargador de 10 W USB-A", included: true },
  { brand: "Motorola", model: "Moto g15, g17, g35 5G y g47", watts: 20, label: "El de la caja", box: "cargador de 20 W USB-A", included: true },
  { brand: "Motorola", model: "Moto g56 5G, g67, g77, g85 5G y g86 5G", watts: 33, label: "El de la caja", box: "cargador de 33 W USB-A", included: true },
  { brand: "Motorola", model: "Motorola edge 60 y edge 60 fusion", watts: 68, label: "El de la caja", box: "cargador de 68 W USB-C", included: true },
  { brand: "Motorola", model: "Motorola edge 60 pro", watts: 90, label: "El de la caja", box: "cargador de 90 W USB-C", included: true },
  { brand: "Motorola", model: "Motorola edge 70 y edge 70 fusion", watts: 68, label: "El de la caja", box: "cargador de 68 W USB-A", included: true },
  { brand: "Motorola", model: "Motorola edge 70 pro", watts: 90, label: "El de la caja", box: "cargador de 90 W USB-C", included: true },
];
