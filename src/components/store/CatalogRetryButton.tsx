"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

export default function CatalogRetryButton() {
    const router = useRouter();
    const [pending, startTransition] = useTransition();

    return (
        <button
            type="button"
            onClick={() => startTransition(() => router.refresh())}
            disabled={pending}
            className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-tc-action px-5 text-sm font-semibold text-tc-paper transition hover:bg-tc-action-hover disabled:opacity-50"
        >
            {pending ? "Cargando…" : "Reintentar"}
        </button>
    );
}
