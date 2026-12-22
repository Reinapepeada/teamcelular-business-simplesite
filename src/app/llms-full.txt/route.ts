import { aiFactsText, aiFileResponse } from "@/lib/aiVisibility";
import { aiPricesText } from "@/lib/llmsText";

export const dynamic = "force-static";
export function GET() { return aiFileResponse(`${aiFactsText()}\n${aiPricesText()}`, "text/plain"); }
