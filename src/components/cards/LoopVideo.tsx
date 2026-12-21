"use client";

import { useEffect, useRef, useState } from "react";
import { BsPlayFill } from "react-icons/bs";

type LoopVideoProps = {
  readonly loopSrc: string;
  readonly fullSrc: string;
  readonly poster: string;
  readonly trackSrc: string;
  readonly label: string;
  readonly describedBy: string;
  readonly playLabel: string;
};

// Recorte corto en bucle, sin barra, como animación. Al tocarlo pasa al video completo con controles.
export default function LoopVideo({ loopSrc, fullSrc, poster, trackSrc, label, describedBy, playLabel }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (full) {
      video.play().catch(() => {});
      return;
    }
    // Con movimiento reducido queda la imagen fija; el botón sigue abriendo el video.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [full]);

  return (
    <div className="relative">
      <video
        ref={ref}
        key={full ? "full" : "loop"}
        muted
        playsInline
        loop={!full}
        controls={full}
        preload={full ? "auto" : "none"}
        width={1280}
        height={720}
        poster={poster}
        aria-label={label}
        aria-describedby={describedBy}
        className="h-auto w-full rounded-2xl bg-tc-charcoal"
      >
        <source src={full ? fullSrc : loopSrc} type="video/mp4" />
        <track kind="descriptions" src={trackSrc} srcLang="es" label="Descripción en español" />
        <a href={fullSrc}>Abrir el video del taller</a>
      </video>
      {!full && (
        <button
          type="button"
          onClick={() => setFull(true)}
          className="absolute inset-0 flex items-end rounded-2xl bg-gradient-to-t from-black/70 via-transparent p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-link sm:p-5"
        >
          <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-tc-paper/95 py-2 pl-3 pr-5 text-[17px] font-semibold text-tc-charcoal shadow-lg">
            <BsPlayFill aria-hidden className="text-2xl" />
            {playLabel}
          </span>
        </button>
      )}
    </div>
  );
}
