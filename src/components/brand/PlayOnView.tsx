"use client";

import { useEffect, useRef } from "react";

// Pone data-anim="ready" al montar (animación pausada en su primer cuadro) y "play" cuando el bloque
// entra en pantalla, una sola vez. Sin JS o con movimiento reducido no hay atributo y el CSS muestra
// el cuadro final, quieto.
export default function PlayOnView({ className = "", children }: { readonly className?: string; readonly children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.anim = "ready";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.anim = "play";
      // Para que la animación en canvas arranque a la par del CSS aunque esté lista un momento después.
      el.dataset.animAt = String(performance.now());
      observer.disconnect();
    }, { rootMargin: "0px 0px -35% 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
