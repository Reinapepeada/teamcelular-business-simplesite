import { TECHNICAL_AUTHOR, TECHNICAL_AUTHOR_PATH } from "@/lib/businessProfile";

interface AuthorBylineProps {
  /** ISO date already rendered elsewhere as dateModified in the Article schema. */
  updatedLabel?: string;
  className?: string;
}

/**
 * Visible author credit. The Article schema declares a Person, and structured
 * data has to reflect what the page actually shows, so the byline and the
 * markup are fed from the same source.
 */
export default function AuthorByline({ updatedLabel, className = "" }: AuthorBylineProps) {
  return (
    <div
      className={`flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-tc-graphite dark:text-tc-ash ${className}`}
    >
      <span>
        Escrito y revisado por{" "}
        <a
          href={TECHNICAL_AUTHOR_PATH}
          rel="author"
          className="font-semibold text-tc-link-ink dark:text-tc-link underline-offset-2 hover:underline"
        >
          {TECHNICAL_AUTHOR.name}
        </a>{`, ${TECHNICAL_AUTHOR.jobTitle.toLowerCase()}.`}
      </span>
      <span className="text-tc-graphite dark:text-tc-ash">
        Repara celulares desde los 12 años. Formación con {TECHNICAL_AUTHOR.training.join(", ")}.
      </span>
      {updatedLabel ? (
        <span className="text-tc-graphite dark:text-tc-ash">Actualizado: {updatedLabel}.</span>
      ) : null}
    </div>
  );
}
