import { iphonePriceList } from "@/lib/iphonePriceList";

export const dynamic = "force-static";

/** Lista que lee Fido. Abierta: son los mismos precios de venta que ya muestran las páginas. */
export function GET() {
  return Response.json(iphonePriceList(), { headers: { "X-Robots-Tag": "noindex" } });
}
