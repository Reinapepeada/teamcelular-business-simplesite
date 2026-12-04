type WorkNote = {
  title: string;
  description: string;
  duration?: string;
  id?: string;
};

export default function RepairWorkNotes({ notes, light = false }: {
  notes: WorkNote[];
  light?: boolean;
}) {
  return (
    <ul className={light ? "divide-y divide-tc-graphite/30" : "divide-y divide-tc-smoke"}>
      {notes.map(({ title, description, duration, id }) => (
        <li id={id} key={title} className="grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[minmax(10rem,1fr)_2fr]">
          <h3 className="font-display text-xl font-semibold leading-tight">{title}</h3>
          <div className={light ? "text-tc-graphite" : "text-tc-ash"}>
            <p className="max-w-[65ch] text-base leading-relaxed">{description}</p>
            {duration && <p className="mt-2 text-sm">Tiempo estimado: {duration}.</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
