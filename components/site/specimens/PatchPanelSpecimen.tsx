'use client';

import { Button } from '@/components/ui/button';
import type { SpecimenCopy } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

const PANELS = 4;
const PORTS_PER_PANEL = 24;
const TOTAL = PANELS * PORTS_PER_PANEL;
const STEP_MS = 1800;
const PREVIEW_PORT = 65;

const pad = (n: number) => String(n).padStart(2, '0');

function Ports({ failing, testing }: { failing: number | null; testing: boolean }) {
  return (
    <div aria-hidden="true" className="grid gap-3 sm:gap-4">
      {Array.from({ length: PANELS }, (_, panel) => (
        <div
          key={panel}
          className="grid grid-cols-12 gap-1 rounded-md border border-white/10 bg-raised p-2 sm:gap-1.5 sm:p-2.5 lg:grid-cols-24"
        >
          {Array.from({ length: PORTS_PER_PANEL }, (_, index) => {
            const port = panel * PORTS_PER_PANEL + index + 1;
            const down = port === failing;
            return (
              <span
                key={port}
                className="relative aspect-5/4 rounded-[0.2rem] border border-white/12 bg-canvas"
              >
                <span
                  className={cn(
                    'absolute inset-x-[22%] top-[18%] h-[18%] rounded-full transition-colors duration-500',
                    !down && 'bg-steel/70',
                    down && testing && 'bg-platinum',
                    down && !testing && 'bg-fault'
                  )}
                />
                {down && (
                  <span
                    className={cn(
                      'absolute -inset-0.5 rounded-[0.3rem] border transition-colors duration-500',
                      testing ? 'border-platinum/70' : 'border-fault'
                    )}
                  />
                )}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

type Incident = { port: number; step: number };
type Props = { copy: SpecimenCopy['patch']; interactive?: boolean };

export default function PatchPanelSpecimen({ copy, interactive }: Props) {
  const [incident, setIncident] = useState<Incident | null>(null);
  const lastStep = copy.steps.length - 1;

  useEffect(() => {
    if (!incident) return;
    const timer = setTimeout(() => {
      setIncident(incident.step < lastStep ? { ...incident, step: incident.step + 1 } : null);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [incident, lastStep]);

  if (!interactive) {
    return (
      <div className="flex size-full items-center px-6 sm:px-10">
        <div className="w-full">
          <Ports failing={PREVIEW_PORT} testing={false} />
        </div>
      </div>
    );
  }

  const testing = incident !== null && incident.step >= 2;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <Ports
        failing={incident && incident.step < lastStep ? incident.port : null}
        testing={testing}
      />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p role="status" className="tabular-nums">
          {incident && incident.step < lastStep
            ? copy.down.replace('{n}', pad(incident.port))
            : copy.up}
        </p>
        <Button
          variant="outline"
          aria-disabled={incident !== null}
          onClick={() => {
            if (incident) return;
            setIncident({ port: 1 + Math.floor(Math.random() * TOTAL), step: 0 });
          }}
        >
          {incident ? copy.running : copy.simulate}
        </Button>
      </div>
      <ol className="mt-6 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
        {copy.steps.map((step, index) => {
          const reached = incident !== null && incident.step >= index;
          return (
            <li
              key={step.title}
              aria-current={incident?.step === index ? 'step' : undefined}
              className="relative border-t border-white/12 py-4"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-x-0 -top-px h-px origin-left bg-platinum transition-transform duration-1000 ease-editorial',
                  reached ? 'scale-x-100' : 'scale-x-0'
                )}
              />
              <p className="font-medium">{step.title}</p>
              <p className="mt-1 text-[0.95rem] text-steel">{step.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
