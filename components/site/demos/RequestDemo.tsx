'use client';

import { SPRING, swap } from '@/lib/motion';
import type { RequestCopy } from '@/lib/types';
import { cn } from '@/lib/utils';
import * as RadioGroup from '@radix-ui/react-radio-group';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Check, Minus, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const STEP_MS = 260;

type GateState = 'pending' | 'passed' | 'blocked' | 'skipped';

/** Una petición atraviesa los controles de una API y se detiene en el primero que no cumple. */
export default function RequestDemo({ copy }: { copy: RequestCopy }) {
  const reduceMotion = useReducedMotion();
  const total = copy.gates.length;
  const [selected, setSelected] = useState(copy.cases[0].id);
  const current = copy.cases.find((item) => item.id === selected) ?? copy.cases[0];
  const limit = current.stopsAt === null ? total : current.stopsAt + 1;
  const [reached, setReached] = useState(limit);
  const finished = reached >= limit;

  useEffect(() => {
    if (finished) return;
    const timer = setTimeout(() => setReached((value) => value + 1), reduceMotion ? 0 : STEP_MS);
    return () => clearTimeout(timer);
  }, [finished, reached, reduceMotion]);

  const stateOf = (index: number): GateState => {
    if (index < reached) return index === current.stopsAt ? 'blocked' : 'passed';
    return finished ? 'skipped' : 'pending';
  };

  return (
    <div className="overflow-hidden rounded-lg border border-white/8 bg-well">
      <RadioGroup.Root
        aria-label={copy.label}
        value={selected}
        onValueChange={(next) => {
          setSelected(next);
          setReached(0);
        }}
        className="grid grid-cols-2 gap-px border-b border-white/8 bg-white/8 sm:grid-cols-4"
      >
        {copy.cases.map((item) => (
          <RadioGroup.Item
            key={item.id}
            value={item.id}
            className="min-h-12 bg-well px-3 text-sm font-medium text-steel transition-colors duration-300 -outline-offset-2 hover:text-platinum data-[state=checked]:bg-lifted data-[state=checked]:text-platinum"
          >
            {item.label}
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>

      <div className="grid sm:grid-cols-2">
        <div className="p-4 sm:p-6">
          <p className="font-mono text-[0.82rem] text-platinum">{copy.request}</p>
          <ol className="mt-4 grid gap-1">
            {copy.gates.map((gate, index) => {
              const state = stateOf(index);
              return (
                <li key={gate.name} className="flex gap-3 py-1.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-colors duration-300',
                      state === 'passed' && 'border-platinum bg-platinum text-canvas',
                      state === 'blocked' && 'border-fault bg-fault text-canvas',
                      (state === 'pending' || state === 'skipped') && 'border-white/20 text-mist'
                    )}
                  >
                    {state !== 'pending' && (
                      <m.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={SPRING.ui}>
                        {state === 'passed' && <Check size={12} strokeWidth={3} />}
                        {state === 'blocked' && <X size={12} strokeWidth={3} />}
                        {state === 'skipped' && <Minus size={12} strokeWidth={2.5} />}
                      </m.span>
                    )}
                  </span>
                  <span
                    className={cn(
                      'text-[0.95rem] leading-snug transition-colors duration-300',
                      state === 'passed' || state === 'blocked' ? 'text-platinum' : 'text-mist'
                    )}
                  >
                    {gate.name}
                    <span className="block text-sm text-mist">{gate.check}</span>
                    {finished && <span className="sr-only">{copy.states[state]}</span>}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div
          aria-live="polite"
          className="flex min-h-44 flex-col border-t border-white/8 p-4 sm:border-t-0 sm:border-l sm:p-6"
        >
          <p className="text-sm text-mist">{copy.response}</p>
          <AnimatePresence mode="wait" initial={false}>
            {finished && (
              <m.div key={selected} variants={swap} initial="hidden" animate="visible" exit="exit">
                <p className="mt-2 flex items-baseline gap-3">
                  <span
                    className={cn(
                      'text-title font-medium tabular-nums [font-stretch:112%]',
                      current.stopsAt === null ? 'text-ok' : 'text-fault'
                    )}
                  >
                    {current.status}
                  </span>
                  <span className="text-steel">{current.title}</span>
                </p>
                <pre className="mt-4 font-mono text-[0.82rem] leading-relaxed whitespace-pre-wrap text-steel">
                  <code>{current.body}</code>
                </pre>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="border-t border-white/8 px-4 py-3 text-sm text-mist sm:px-6">{copy.caption}</p>
    </div>
  );
}
