'use client';

import SubmitButton, { type SubmitStatus } from '@/components/site/SubmitButton';
import { Segmented } from '@/components/ui/segmented';
import type { SpecimenCopy } from '@/lib/types';
import { useState } from 'react';

const STATES: readonly SubmitStatus[] = ['idle', 'sending', 'success', 'error'];

type Props = { copy: SpecimenCopy['states']; interactive?: boolean };

export default function StatesSpecimen({ copy, interactive }: Props) {
  const [status, setStatus] = useState<SubmitStatus>('idle');

  if (!interactive) {
    return (
      <div className="flex size-full flex-col items-center justify-center gap-3">
        {STATES.map((state) => (
          <span
            key={state}
            className="grid h-13 w-64 place-items-center rounded-full border border-white/15 font-medium text-steel first:border-transparent first:bg-platinum first:text-canvas"
          >
            {copy.button[state]}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-12 py-8 sm:py-16">
      <SubmitButton type="button" status={status} copy={copy.button} className="sm:scale-125" />
      <div className="grid justify-items-center gap-4">
        <Segmented
          label={copy.label}
          value={status}
          onChange={setStatus}
          options={STATES.map((state) => ({ value: state, label: copy.options[state] }))}
        />
        <p className="text-center text-[0.95rem] text-steel">{copy.hint}</p>
      </div>
    </div>
  );
}
