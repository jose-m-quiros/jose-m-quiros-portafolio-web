'use client';

import { Button } from '@/components/ui/button';
import { SPRING, swap } from '@/lib/motion';
import type { WorkflowCopy } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Check } from 'lucide-react';
import { useState } from 'react';

/** Un registro que solo avanza de estado cuando cumple la regla del siguiente. */
export default function WorkflowDemo({ copy }: { copy: WorkflowCopy }) {
  const [step, setStep] = useState(1);
  const last = copy.states.length - 1;
  const finished = step === last;

  return (
    <div className="flex flex-1 flex-col rounded-lg border border-white/8 bg-well p-4 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <p className="font-medium">{copy.record}</p>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setStep((current) => (current === last ? 0 : current + 1))}
        >
          {finished ? copy.restart : copy.advance}
        </Button>
      </div>

      <ol className="mt-5 flex flex-1 flex-col justify-between">
        {copy.states.map((state, index) => {
          const current = index === step;
          const done = index < step || finished;
          return (
            <li
              key={state.name}
              aria-current={current ? 'step' : undefined}
              className="relative flex h-11 items-center gap-3.5 px-3.5"
            >
              {current && (
                <m.span
                  layoutId="workflow-state"
                  transition={SPRING.ui}
                  className="absolute inset-0 rounded-md border border-white/12 bg-lifted"
                />
              )}
              <span
                aria-hidden="true"
                className={cn(
                  'relative grid size-5 place-items-center rounded-full border transition-colors duration-500',
                  done ? 'border-platinum bg-platinum text-canvas' : 'border-white/25',
                  current && !done && 'border-platinum'
                )}
              >
                <m.span
                  initial={false}
                  animate={{ scale: done ? 1 : 0, opacity: done ? 1 : 0 }}
                  transition={SPRING.ui}
                >
                  <Check size={12} strokeWidth={3} />
                </m.span>
              </span>
              <span
                className={cn(
                  'relative transition-colors duration-500',
                  current || done ? 'text-platinum' : 'text-mist'
                )}
              >
                {state.name}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 min-h-12 border-t border-white/8 pt-4" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <m.p
            key={step}
            variants={swap}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="text-[0.95rem] text-steel"
          >
            {copy.states[step].rule}
          </m.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
