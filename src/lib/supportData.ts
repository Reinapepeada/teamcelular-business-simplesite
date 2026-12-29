/**
 * Fin de los parches de seguridad por modelo, leído el 1 de diciembre de 2026.
 *
 * - Samsung: campo «Security Update Period (Valid until)» de la ficha del
 *   modelo en samsung.com (Argentina para A37, A56 y A57; Reino Unido, África
 *   o India para el resto) y lista de security.samsungmobile.com. Con solo el
 *   año: lanzamiento más los años que promete Samsung.
 * - Xiaomi: columna «Security Update EOL Date» de trust.mi.com.
 * - Google: ya no publica fechas. Es el mes en que salió a la venta, según
 *   support.google.com/pixelphone/answer/15738422, más 5 o 7 años.
 *
 * Sin fuente del fabricante no hay fila.
 */
export type SupportRow = {
  model: string;
  /** "AAAA-MM" o "AAAA". `null` cuando el fabricante no publica fecha. */
  end: string | null;
  /** Reemplaza a la fecha cuando no hay una. */
  note?: string;
};

/** Mes en que se leyeron las fechas de esta lista. */
export const SUPPORT_READ_MONTH = "2026-12";

const NOT_LISTED = "Ya no figura en la lista de parches de Samsung.";

export const SUPPORT_ROWS: SupportRow[] = [
  { model: "iPhone 11 y posteriores, SE 2020 y SE 2022", end: null, note: "Reciben iOS 27. Apple no publica fecha de fin." },
  { model: "iPhone XS, XR y anteriores", end: null, note: "No reciben iOS 26 ni iOS 27." },

  { model: "Galaxy A04 y A13", end: null, note: NOT_LISTED },
  { model: "Galaxy A52", end: null, note: NOT_LISTED },
  { model: "Galaxy S21, S21+ y S21 Ultra", end: "2026-02" },
  { model: "Galaxy S21 FE", end: "2027-01" },
  { model: "Galaxy S22, S22+ y S22 Ultra", end: "2027-02" },
  { model: "Galaxy A14 y A14 5G", end: "2027" },
  { model: "Galaxy A53 5G", end: "2027" },
  { model: "Galaxy Z Fold4 y Z Flip4", end: "2027-08" },
  { model: "Galaxy A05s", end: "2027-10" },
  { model: "Galaxy S23, S23+ y S23 Ultra", end: "2028-02" },
  { model: "Galaxy A34 5G y A54 5G", end: "2028-03" },
  { model: "Galaxy A06", end: "2028" },
  { model: "Galaxy S23 FE", end: "2028-10" },
  { model: "Galaxy A35 5G y A55 5G", end: null, note: "Samsung publica dos fechas: marzo de 2028 y primer trimestre de 2029." },
  { model: "Galaxy A15 y A25 5G", end: "2029-01" },
  { model: "Galaxy A16 5G", end: "2030-10" },
  { model: "Galaxy S24, S24+ y S24 Ultra", end: "2031-01" },
  { model: "Galaxy A26 5G y A36 5G", end: "2031-03" },
  { model: "Galaxy A16 (4G)", end: "2031-08" },
  { model: "Galaxy S24 FE", end: "2031-10" },
  { model: "Galaxy S25, S25+ y S25 Ultra", end: "2032" },
  { model: "Galaxy A37, A56 5G y A57", end: "2032-03" },
  { model: "Galaxy S26, S26+ y S26 Ultra", end: "2033" },

  { model: "Redmi Note 12 5G", end: "2026-03" },
  { model: "Redmi Note 12 Pro (4G)", end: "2026-04" },
  { model: "Redmi 13C", end: "2026-11" },
  { model: "Redmi Note 12 (4G) y Note 12 Pro 5G", end: "2027-03" },
  { model: "Redmi Note 13, 13 5G, 13 Pro y 13 Pro 5G", end: "2028-01" },
  { model: "POCO X6 5G, X6 Pro y M6 Pro", end: "2028-01" },
  { model: "Redmi 14C", end: "2028-09" },
  { model: "Redmi Note 14 5G, 14 Pro y 14 Pro 5G", end: "2029-01" },
  { model: "POCO X7 y X7 Pro", end: "2029-01" },
  { model: "Redmi Note 14 (4G)", end: "2031-03" },
  { model: "Redmi 15C", end: "2031-08" },
  { model: "Redmi Note 15, 15 Pro y 15 Pro 5G", end: "2032-01" },

  { model: "Pixel 6 y 6 Pro", end: "2026-10" },
  { model: "Pixel 6a", end: "2027-07" },
  { model: "Pixel 7 y 7 Pro", end: "2027-10" },
  { model: "Pixel 7a", end: "2028-05" },
  { model: "Pixel 8 y 8 Pro", end: "2030-10" },
  { model: "Pixel 8a", end: "2031-05" },
  { model: "Pixel 9 y 9 Pro XL", end: "2031-08" },
  { model: "Pixel 9a", end: "2032-04" },
  { model: "Pixel 10, 10 Pro y 10 Pro XL", end: "2032-08" },
  { model: "Pixel 11, 11 Pro y 11 Pro XL", end: "2033-08" },
];

const MONTH = new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric", timeZone: "UTC" });

/** "febrero de 2027" para "2027-02"; "2031" queda igual. */
export const supportEndLabel = (end: string) => (end.length === 4 ? end : MONTH.format(new Date(`${end}-01T00:00:00Z`)));
