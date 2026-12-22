"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = ".tc-reveal, .tc-stagger, .tc-zoom, .tc-icon, .tc-mark";

// Las entradas corren solas cuando el bloque aparece, sin depender de cuánto baja la persona.
// Solo se marca lo que está más abajo de la pantalla al cargar: data-reveal="wait" lo deja en el
// primer cuadro y "play" lo arranca. Sin JS, con movimiento reducido o si algo carga después,
// no hay atributo y se ve quieto y completo.
export default function RevealOnView() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = new Set<HTMLElement>();
    // Sin límite hacia arriba: lo que se pasa de un salto (ancla, tecla Fin) también arranca y no queda a medias.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.dataset.reveal = "play";
        waiting.delete(el);
        observer.unobserve(el);
      }
    }, { rootMargin: "100000px 0px -10% 0px" });
    document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (el.dataset.reveal || el.getBoundingClientRect().top < innerHeight) return;
      el.dataset.reveal = "wait";
      waiting.add(el);
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      waiting.forEach((el) => delete el.dataset.reveal);
    };
  }, [pathname]);

  return null;
}
