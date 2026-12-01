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
    <div className="rounded-[28px] bg-[#1d1d1f] p-5 sm:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-lg font-semibold text-[#f5f5f7]">{title}</p>
        <p aria-live="polite" className="shrink-0 text-sm text-[#a1a1a6]">{count} de {items.length}</p>
      </div>
      <div aria-hidden className="mt-3 h-1 rounded-full bg-[#333336]">
        <div className="h-1 rounded-full bg-[#6aa6ff] transition-[width] motion-reduce:transition-none" style={{ width: `${(count / items.length) * 100}%` }} />
      </div>
      <ul className="mt-4 divide-y divide-[#333336]">
        {items.map((item, index) => (
          <li key={item.title}>
            <label className="flex cursor-pointer gap-4 py-4">
              <input type="checkbox" checked={done[index]} onChange={() => setDone((previous) => previous.map((value, position) => (position === index ? !value : value)))} className="mt-1 h-5 w-5 shrink-0 accent-[#1766f2]" />
              <span>
                <span className="flex items-center gap-2 font-semibold text-[#f5f5f7]"><span aria-hidden className="text-[#6aa6ff]">{item.icon}</span>{item.title}</span>
                <span className="mt-1 block">{item.detail}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
