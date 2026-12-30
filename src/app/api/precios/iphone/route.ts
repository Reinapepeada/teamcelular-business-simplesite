import { createHash, timingSafeEqual } from "node:crypto";
import { iphonePriceList } from "@/lib/iphonePriceList";

const digest = (text: string) => createHash("sha256").update(text).digest();

/** Lista que lee Fido. Sin la clave, o sin PRICE_LIST_TOKEN cargada, responde como si no existiera. */
export function GET(request: Request) {
  const token = process.env.PRICE_LIST_TOKEN;
  const sent = request.headers.get("authorization") ?? "";
  if (!token || !timingSafeEqual(digest(sent), digest(`Bearer ${token}`))) return new Response(null, { status: 404 });
  return Response.json(iphonePriceList(), { headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
}
