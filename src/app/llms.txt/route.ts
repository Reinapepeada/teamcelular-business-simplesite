import { aiFileResponse } from "@/lib/aiVisibility";
import { llmsText } from "@/lib/llmsText";

export const dynamic = "force-static";
export function GET() { return aiFileResponse(llmsText(), "text/plain"); }
