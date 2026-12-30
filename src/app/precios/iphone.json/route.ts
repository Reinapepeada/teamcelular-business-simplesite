import { iphonePriceList } from "@/lib/iphonePriceList";

export const dynamic = "force-static";
export function GET() {
  return Response.json(iphonePriceList());
}
