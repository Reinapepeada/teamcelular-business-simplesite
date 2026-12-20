import { Fragment, type ReactNode } from "react";
import { BsArrowDown, BsArrowRight } from "react-icons/bs";

/** Filas con icono. Numeradas para un procedimiento en orden; con `numbered={false}`, una lista sin orden. */
export function IconSteps({ steps, numbered = true }: { steps: { icon: ReactNode; title: string; text: ReactNode }[]; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="divide-y divide-tc-smoke border-y border-tc-smoke">
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-x-4 py-4">
          <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-tc-charcoal text-xl text-tc-link">{step.icon}</span>
          <div>
            <p className="font-semibold text-tc-silk">{numbered ? <span className="mr-2 text-tc-ash">{String(index + 1).padStart(2, "0")}</span> : null}{step.title}</p>
            <div className="mt-1">{step.text}</div>
          </div>
        </li>
      ))}
    </List>
  );
}

/** Dónde está la causa: una fila de etapas con la probable resaltada. El texto lo repite para quien no ve el color. */
export function CauseTrack({ label, steps, active }: { label: string; steps: string[]; active: string[] }) {
  return (
    <div>
      <p className="text-sm text-tc-ash">{label}</p>
      <ol className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        {steps.map((step, index) => (
          <li key={step} className="inline-flex items-center gap-2">
            {index > 0 ? <BsArrowRight aria-hidden className="text-tc-steel" /> : null}
            <span className={`rounded-full px-3 py-1 font-semibold ${active.includes(step) ? "bg-tc-link text-tc-canvas" : "bg-tc-smoke text-tc-ash"}`}>
              {step}{active.includes(step) ? <span className="sr-only"> (probable)</span> : null}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Esquema de bloques con iconos. Con `arrows` muestra una secuencia; sin
 * flechas, opciones lado a lado. Es un dibujo hecho en HTML: no es una foto.
 */
export function FlowDiagram({ nodes, caption, arrows = true }: {
  nodes: { icon: ReactNode; title: string; text: string }[];
  caption: string;
  arrows?: boolean;
}) {
  return (
    <figure className="rounded-[28px] bg-tc-charcoal p-5 sm:p-7">
      <div className="flex flex-col gap-4 text-center sm:flex-row sm:items-start">
        {nodes.map((node, index) => (
          <Fragment key={node.title}>
            {arrows && index > 0 ? (
              <span aria-hidden className="self-center text-tc-ash sm:mt-4 sm:self-start">
                <BsArrowDown className="sm:hidden" /><BsArrowRight className="hidden sm:block" />
              </span>
            ) : null}
            <div className="flex-1">
              <span aria-hidden className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-tc-canvas text-2xl text-tc-link">{node.icon}</span>
              <p className="font-semibold text-tc-silk">{node.title}</p>
              <p className="mt-1 text-sm text-tc-ash">{node.text}</p>
            </div>
          </Fragment>
        ))}
      </div>
      <figcaption className="mt-5 border-t border-tc-graphite pt-4 text-sm text-tc-ash">{caption}</figcaption>
    </figure>
  );
}
