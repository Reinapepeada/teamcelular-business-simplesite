import { Fragment, type ReactNode } from "react";
import { BsArrowDown, BsArrowRight } from "react-icons/bs";

/** Filas con icono. Numeradas para un procedimiento en orden; con `numbered={false}`, una lista sin orden. */
export function IconSteps({ steps, numbered = true }: { steps: { icon: ReactNode; title: string; text: ReactNode }[]; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="divide-y divide-[#333336] border-y border-[#333336]">
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-x-4 py-4">
          <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1d1d1f] text-xl text-[#6aa6ff]">{step.icon}</span>
          <div>
            <p className="font-semibold text-[#f5f5f7]">{numbered ? <span className="mr-2 text-[#a1a1a6]">{String(index + 1).padStart(2, "0")}</span> : null}{step.title}</p>
            <div className="mt-1">{step.text}</div>
          </div>
        </li>
      ))}
    </List>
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
    <figure className="rounded-[28px] bg-[#1d1d1f] p-5 sm:p-7">
      <div className="flex flex-col gap-4 text-center sm:flex-row sm:items-start">
        {nodes.map((node, index) => (
          <Fragment key={node.title}>
            {arrows && index > 0 ? (
              <span aria-hidden className="self-center text-[#86868b] sm:mt-4 sm:self-start">
                <BsArrowDown className="sm:hidden" /><BsArrowRight className="hidden sm:block" />
              </span>
            ) : null}
            <div className="flex-1">
              <span aria-hidden className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-black text-2xl text-[#6aa6ff]">{node.icon}</span>
              <p className="font-semibold text-[#f5f5f7]">{node.title}</p>
              <p className="mt-1 text-sm text-[#a1a1a6]">{node.text}</p>
            </div>
          </Fragment>
        ))}
      </div>
      <figcaption className="mt-5 border-t border-[#424245] pt-4 text-sm text-[#a1a1a6]">{caption}</figcaption>
    </figure>
  );
}
