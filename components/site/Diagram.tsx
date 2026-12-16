import type { Stage } from '@/lib/types';

/** Flujo por etapas: horizontal en escritorio, vertical en móvil. */
export default function Diagram({ stages }: { stages: Stage[] }) {
  return (
    <ol className="diagram" style={{ '--count': stages.length } as React.CSSProperties}>
      {stages.map((stage) => (
        <li key={stage.title}>
          <p className="diagram-stage">{stage.title}</p>
          <ul>
            {stage.nodes.map((node) => (
              <li key={node.name}>
                <strong>{node.name}</strong>
                <span>{node.note}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
