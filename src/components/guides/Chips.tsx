/** Grupo de opciones excluyentes. Son radios nativos: andan con teclado y lector de pantalla. */
export default function Chips<T extends string | number>({ legend, name, options, value, onChange }: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm text-tc-ash">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-tc-smoke px-4 text-sm text-tc-silk has-[:checked]:bg-tc-silk has-[:checked]:text-tc-canvas has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-tc-link">
            <input type="radio" name={name} className="sr-only" checked={option.value === value} onChange={() => onChange(option.value)} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Marco común de las herramientas: tarjeta oscura con título y resultado anunciado. */
export function ToolCard({ title, children, result }: { title: string; children: React.ReactNode; result: React.ReactNode }) {
  return (
    <div className="space-y-5 rounded-[28px] bg-tc-charcoal p-5 sm:p-7">
      <p className="text-lg font-semibold text-tc-silk">{title}</p>
      {children}
      <div aria-live="polite" className="space-y-2 border-t border-tc-graphite pt-5">{result}</div>
    </div>
  );
}
