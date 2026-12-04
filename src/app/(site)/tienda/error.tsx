"use client";

import { useEffect } from "react";
import { capturePostHogException } from "@/lib/analytics/posthog";

export default function StoreError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => { capturePostHogException(error); }, [error]);
  return (
    <section className="mx-auto my-12 max-w-xl rounded-3xl border border-tc-mist bg-tc-paper p-8 text-center dark:border-tc-graphite dark:bg-tc-charcoal">
      <h1 className="text-2xl font-semibold">No pudimos cargar la tienda</h1>
      <p className="mt-3 text-tc-ash">Puede ser una falla temporal. Probá de nuevo en unos instantes.</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-tc-action px-5 text-sm font-semibold text-tc-paper"
      >
        Reintentar
      </button>
    </section>
  );
}
