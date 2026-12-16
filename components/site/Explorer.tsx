'use client';

import type { Stage } from '@/lib/types';
import { useRef, useState } from 'react';

/** Recorrido interactivo por las etapas de una arquitectura (patrón de pestañas). */
export default function Explorer({
  title,
  hint,
  stages,
}: {
  title: string;
  hint: string;
  stages: Stage[];
}) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (event: React.KeyboardEvent) => {
    const target = {
      ArrowRight: (current + 1) % stages.length,
      ArrowLeft: (current - 1 + stages.length) % stages.length,
      Home: 0,
      End: stages.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setCurrent(target);
    tabs.current[target]?.focus();
  };

  return (
    <div className="explorer">
      <h4>{title}</h4>
      <p className="explorer-hint">{hint}</p>
      <div
        className="explorer-track"
        role="tablist"
        aria-label={title}
        onKeyDown={move}
        style={{ '--at': current, '--count': stages.length } as React.CSSProperties}
      >
        {stages.map((stage, index) => (
          <button
            key={stage.title}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`stage-tab-${index}`}
            aria-selected={current === index}
            aria-controls="stage-panel"
            tabIndex={current === index ? 0 : -1}
            data-passed={index <= current || undefined}
            onClick={() => setCurrent(index)}
          >
            {stage.title}
          </button>
        ))}
      </div>
      <div
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${current}`}
        tabIndex={0}
        className="explorer-panel"
      >
        <dl key={current}>
          {stages[current].nodes.map((node) => (
            <div key={node.name}>
              <dt>{node.name}</dt>
              <dd>{node.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
