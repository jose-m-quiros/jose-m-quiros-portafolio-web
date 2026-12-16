'use client';

import type { Content } from '@/lib/types';
import { useEffect, useState } from 'react';

const PORTS_PER_PANEL = 24;
const PANELS = 4;
const STEP_MS = 1900;

const pad = (n: number) => String(n).padStart(2, '0');

type Incident = { site: number; step: number };

export default function Rack({ copy }: { copy: Content['rack'] }) {
  const [incident, setIncident] = useState<Incident | null>(null);
  const total = copy.steps.length;
  const running = incident !== null && incident.step < total;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setIncident((current) => current && { ...current, step: current.step + 1 }),
      STEP_MS
    );
    return () => clearTimeout(timer);
  }, [incident, running]);

  const start = (site: number) => {
    if (!running) setIncident({ site, step: 0 });
  };

  const portState = (site: number) => {
    if (!running || incident.site !== site) return undefined;
    return incident.step === total - 1 ? 'testing' : 'down';
  };

  return (
    <div className="rack">
      <p className="sr-only">{copy.label}</p>

      {/* El clic en un puerto es un atajo de ratón: el botón ofrece la misma acción con teclado. */}
      <div
        className="rack-frame"
        aria-hidden="true"
        data-running={running || undefined}
        onClick={(event) => {
          const port = (event.target as HTMLElement).closest<HTMLElement>('[data-site]');
          if (port) start(Number(port.dataset.site));
        }}
      >
        {Array.from({ length: PANELS }, (_, panel) => {
          const first = panel * PORTS_PER_PANEL + 1;
          return (
            <div className="rack-panel" key={panel}>
              <span className="rack-label">
                {pad(first)}–{pad(first + PORTS_PER_PANEL - 1)}
              </span>
              <div className="rack-ports">
                {Array.from({ length: PORTS_PER_PANEL }, (_, index) => {
                  const site = first + index;
                  return (
                    <span
                      key={site}
                      className="port"
                      data-site={site}
                      data-state={portState(site)}
                      style={{ '--i': site } as React.CSSProperties}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rack-console">
        <div className="rack-status">
          <p role="status" data-down={running || undefined}>
            <span className="led" aria-hidden="true" />
            {running ? copy.statusDown.replace('{n}', pad(incident.site)) : copy.statusUp}
          </p>
          <button
            type="button"
            className="button button-quiet"
            aria-disabled={running}
            onClick={() => start(1 + Math.floor(Math.random() * PANELS * PORTS_PER_PANEL))}
          >
            {running ? copy.running : copy.simulate}
          </button>
        </div>

        <ol className="rack-steps">
          {copy.steps.map((step, index) => (
            <li
              key={step.title}
              aria-current={running && incident.step === index ? 'step' : undefined}
              data-done={(incident !== null && incident.step > index) || undefined}
            >
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
        <p className="rack-note">{copy.note}</p>
      </div>
    </div>
  );
}
