import type { Stage } from '@/lib/types';

/** Recorrido de la información por etapas: en fila en escritorio, en columna en móvil. */
export default function ProjectFlow({ stages }: { stages: Stage[] }) {
  return (
    <ol
      className="mt-6 grid gap-y-8 md:grid-cols-[repeat(var(--stages),minmax(0,1fr))]"
      style={{ '--stages': stages.length } as React.CSSProperties}
    >
      {stages.map((stage) => (
        <li
          key={stage.title}
          className="relative border-white/14 max-md:border-l max-md:pl-6 md:border-t md:pt-6 md:pr-6"
        >
          <span
            aria-hidden="true"
            className="absolute size-2 rounded-full bg-platinum max-md:top-2 max-md:-left-1 md:-top-1 md:left-0"
          />
          <p className="font-medium">{stage.title}</p>
          <ul className="mt-3 grid gap-3 text-[0.95rem] leading-snug">
            {stage.nodes.map((node) => (
              <li key={node.name}>
                {node.name}
                <span className="mt-0.5 block text-steel">{node.note}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
