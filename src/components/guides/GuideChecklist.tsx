"use client";

import { useState, type ReactNode } from "react";

/** Lista para ir tildando. No guarda nada: al recargar la página empieza de cero. */
export default function GuideChecklist({ title, items }: {
  title: string;
  items: { icon: ReactNode; title: string; detail: ReactNode }[];
}) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const count = done.filter(Boolean).length;

  return (
    <div className="rounded-[28px] bg-tc-charcoal p-5 sm:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-lg font-semibold text-tc-silk">{title}</p>
        <p aria-live="polite" className="shrink-0 text-sm text-tc-ash">{count} de {items.length}</p>
      </div>
      <div aria-hidden className="mt-3 h-1 rounded-full bg-tc-smoke">
        <div className="h-1 rounded-full bg-tc-link transition-[width] motion-reduce:transition-none" style={{ width: `${(count / items.length) * 100}%` }} />
      </div>
      <ul className="mt-4 divide-y divide-tc-smoke">
        {items.map((item, index) => (
          <li key={item.title}>
            <label className="flex cursor-pointer gap-4 py-4">
              <input type="checkbox" checked={done[index]} onChange={() => setDone((previous) => previous.map((value, position) => (position === index ? !value : value)))} className="mt-1 h-5 w-5 shrink-0 accent-tc-action" />
              <span>
                <span className="flex items-center gap-2 font-semibold text-tc-silk"><span aria-hidden className="text-tc-link">{item.icon}</span>{item.title}</span>
                <span className="mt-1 block">{item.detail}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
