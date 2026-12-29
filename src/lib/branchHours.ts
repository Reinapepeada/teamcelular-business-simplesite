import { BUSINESS_PROFILE } from "@/lib/businessProfile";

const PARTS = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Argentina/Buenos_Aires",
  weekday: "long",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/**
 * Si las sucursales atienden en ese momento, con la hora de Buenos Aires.
 * shortcut: no conoce feriados, así que un feriado de semana figura abierto; sumar la lista si se muestra un «abierto ahora».
 */
export function isBranchOpen(now = new Date()) {
  const part = Object.fromEntries(PARTS.formatToParts(now).map(({ type, value }) => [type, value]));
  const time = `${part.hour}:${part.minute}`;
  const { days, opens, closes } = BUSINESS_PROFILE.hours;
  return (days as readonly string[]).includes(part.weekday) && time >= opens && time < closes;
}
