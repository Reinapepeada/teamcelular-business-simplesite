import { BsPlus } from "react-icons/bs";

export default function RepairFaqList({ items }: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="divide-y divide-tc-smoke border-y border-tc-smoke">
      {items.map(({ question, answer }, index) => (
        <details key={question} data-faq-index={index + 1} className="group py-5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 rounded-lg text-[17px] font-semibold leading-snug text-tc-silk focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-link sm:text-[19px] [&::-webkit-details-marker]:hidden">
            {question}
            <BsPlus aria-hidden className="h-6 w-6 shrink-0 text-tc-ash transition-transform group-open:rotate-45 motion-reduce:transition-none" />
          </summary>
          <p className="mt-3 max-w-[65ch] text-[16px] leading-relaxed text-tc-ash">{answer}</p>
        </details>
      ))}
    </div>
  );
}
