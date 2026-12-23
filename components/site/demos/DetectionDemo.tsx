'use client';

import { Segmented } from '@/components/ui/segmented';
import { firstAlert, type Attempt } from '@/lib/detection';
import { swap } from '@/lib/motion';
import type { DetectionCopy } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { useState } from 'react';

const SPAN = 60;
const THRESHOLDS = ['3', '5', '8', '12'] as const;
const WINDOWS = ['10', '30', '60'] as const;

type SourceId = keyof DetectionCopy['sources'];
type Source = { id: SourceId; ip: string; attack: boolean; attempts: Attempt[] };

const failures = (...seconds: number[]): Attempt[] => seconds.map((at) => ({ at, failed: true }));

/** Datos ficticios. Las IP pertenecen a los rangos reservados para documentación (RFC 5737). */
const SOURCES: Source[] = [
  {
    id: 'person',
    ip: '198.51.100.24',
    attack: false,
    attempts: [...failures(6, 14, 27, 41), { at: 49, failed: false }],
  },
  {
    id: 'burst',
    ip: '203.0.113.77',
    attack: true,
    attempts: failures(...Array.from({ length: 15 }, (_, index) => 18 + index * 1.2)),
  },
  {
    id: 'slow',
    ip: '192.0.2.50',
    attack: true,
    attempts: failures(3, 12, 21, 30, 39, 48, 57),
  },
];

const percent = (seconds: number) => `${(seconds / SPAN) * 100}%`;

/** Una regla de fuerza bruta que se calibra a mano y se evalúa de verdad sobre tres fuentes. */
export default function DetectionDemo({ copy }: { copy: DetectionCopy }) {
  const [threshold, setThreshold] = useState<(typeof THRESHOLDS)[number]>('5');
  const [seconds, setSeconds] = useState<(typeof WINDOWS)[number]>('10');

  const results = SOURCES.map((source) => {
    const alert = firstAlert(source.attempts, Number(threshold), Number(seconds));
    const correct = source.attack === (alert !== null);
    const template = source.attack
      ? alert === null
        ? copy.verdicts.missed
        : copy.verdicts.detected
      : alert === null
        ? copy.verdicts.quiet
        : copy.verdicts.falseAlarm;
    return {
      source,
      alert,
      correct,
      verdict: template.replace('{s}', String(Math.round(alert ?? 0))),
    };
  });

  const falseAlarm = results.some(({ source, alert }) => !source.attack && alert !== null);
  const outcome = results.every(({ correct }) => correct)
    ? 'solved'
    : falseAlarm
      ? 'sensitive'
      : 'blind';

  return (
    <div className="overflow-hidden rounded-lg border border-white/8 bg-well">
      <div className="flex flex-wrap gap-x-10 gap-y-4 border-b border-white/8 p-4 sm:p-6">
        <div>
          <p aria-hidden="true" className="mb-2 text-sm text-mist">
            {copy.threshold}
          </p>
          <Segmented
            label={copy.threshold}
            value={threshold}
            onChange={setThreshold}
            options={THRESHOLDS.map((value) => ({ value, label: value }))}
          />
        </div>
        <div>
          <p aria-hidden="true" className="mb-2 text-sm text-mist">
            {copy.window}
          </p>
          <Segmented
            label={copy.window}
            value={seconds}
            onChange={setSeconds}
            options={WINDOWS.map((value) => ({ value, label: `${value} s` }))}
          />
        </div>
      </div>

      <ul className="p-4 sm:p-6">
        {results.map(({ source, alert, correct, verdict }) => (
          <li key={source.id} className="border-b border-white/8 py-4 first:pt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p>
                <span className="font-medium">{copy.sources[source.id]}</span>
                <span className="ml-3 font-mono text-[0.82rem] text-mist">{source.ip}</span>
              </p>
              <p className={cn('text-[0.95rem]', correct ? 'text-ok' : 'text-fault')}>{verdict}</p>
            </div>
            <div aria-hidden="true" className="relative mt-3 h-10 rounded-sm bg-white/4">
              {alert !== null && (
                <m.span
                  key={`${alert}-${seconds}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className={cn(
                    'absolute inset-y-0 border-r-2',
                    correct ? 'border-ok bg-ok/12' : 'border-fault bg-fault/12'
                  )}
                  style={{
                    left: percent(Math.max(0, alert - Number(seconds))),
                    right: percent(SPAN - alert),
                  }}
                />
              )}
              {source.attempts.map((attempt) => (
                <span
                  key={attempt.at}
                  className={cn(
                    'absolute top-1/2 -translate-x-1/2 -translate-y-1/2',
                    attempt.failed
                      ? 'h-5 w-0.5 rounded-full bg-platinum'
                      : 'size-2.5 rounded-full border-2 border-platinum'
                  )}
                  style={{ left: percent(attempt.at) }}
                />
              ))}
            </div>
          </li>
        ))}
        <li aria-hidden="true" className="flex justify-between pt-2 text-sm text-mist tabular-nums">
          {[0, 15, 30, 45, 60].map((mark) => (
            <span key={mark}>{mark} s</span>
          ))}
        </li>
      </ul>

      <div className="border-t border-white/8 px-4 py-4 sm:px-6" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <m.p key={outcome} variants={swap} initial="hidden" animate="visible" exit="exit">
            {copy.outcomes[outcome]}
          </m.p>
        </AnimatePresence>
        <p className="mt-1 text-sm text-mist">{copy.caption}</p>
      </div>
    </div>
  );
}
