import type { ReactNode } from "react";
import GlassScreen from "@/components/brand/GlassScreen";

// Cierre común del sitio: la pantalla de la portada con título, bajada y una acción.
export default function ClosingCta({ title, text, children }: {
  readonly title: string;
  readonly text: string;
  readonly children: ReactNode;
}) {
  return (
    <section aria-labelledby="cierre-title" className="w-full">
      <GlassScreen>
        <h2 id="cierre-title" className="tc-display mx-auto max-w-2xl text-balance">{title}</h2>
        <p className="tc-body mx-auto mt-5 max-w-md text-balance !text-tc-silk">{text}</p>
        <div className="mt-9 flex flex-col items-center gap-3">{children}</div>
      </GlassScreen>
    </section>
  );
}
