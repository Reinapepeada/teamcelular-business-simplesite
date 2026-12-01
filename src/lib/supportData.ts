/**
 * Fin de los parches de seguridad por modelo, al 1 de diciembre de 2026.
 *
 * Fechas con mes: lista de Engadget del 5 de julio de 2026 y aviso de Android
 * Authority del 3 de febrero de 2026 (Galaxy S21). Fechas con solo año: año de
 * lanzamiento más los años que promete el fabricante. Sin fuente no hay fila.
 */
export type SupportRow = {
  model: string;
  /** "AAAA-MM" o "AAAA". `null` cuando el fabricante no publica fecha. */
  end: string | null;
  /** Reemplaza a la fecha cuando no hay una. */
  note?: string;
};

export const SUPPORT_ROWS: SupportRow[] = [
  { model: "iPhone 11 y posteriores, SE 2020 y SE 2022", end: null, note: "Reciben iOS 27. Apple no publica fecha de fin." },
  { model: "iPhone XS, XR y anteriores", end: null, note: "No reciben iOS 26 ni iOS 27." },
  { model: "Galaxy S21, S21+ y S21 Ultra", end: "2026-02" },
  { model: "Galaxy A52", end: null, note: "Ya no recibe parches." },
  { model: "Galaxy S21 FE", end: "2027-01" },
  { model: "Galaxy S22, S22+ y S22 Ultra", end: "2027-02" },
  { model: "Galaxy A53 5G", end: "2027-04" },
  { model: "Galaxy A14", end: "2027-05" },
  { model: "Galaxy Z Fold4 y Z Flip4", end: "2027-08" },
  { model: "Galaxy S24, S24+ y S24 Ultra", end: "2031" },
  { model: "Galaxy S25, S25+ y S25 Ultra", end: "2032" },
  { model: "Galaxy A37 y A57", end: "2032" },
  { model: "Galaxy S26, S26+ y S26 Ultra", end: "2033" },
  { model: "Pixel 6 y 6 Pro", end: "2026-10" },
  { model: "Pixel 6a", end: "2027-07" },
  { model: "Pixel 7 y 7 Pro", end: "2027-10" },
  { model: "Pixel 8 y 8 Pro", end: "2030" },
  { model: "Pixel 9", end: "2031" },
  { model: "Pixel 10", end: "2032" },
];

const MONTH = new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric", timeZone: "UTC" });

/** "febrero de 2027" para "2027-02"; "2031" queda igual. */
export const supportEndLabel = (end: string) => (end.length === 4 ? end : MONTH.format(new Date(`${end}-01T00:00:00Z`)));
