'use client';

import { Button } from '@/components/ui/button';
import { EASE_EDITORIAL, SPRING } from '@/lib/motion';
import type { SpecimenCopy } from '@/lib/types';
import { cubicBezier, type Transition } from 'framer-motion';
import * as m from 'framer-motion/m';
import { useState } from 'react';

const CURVE_SECONDS = 1.1;
const FRAMES = 16;

const ease = cubicBezier(...EASE_EDITORIAL);

/** Posición del resorte en el instante t, solución del oscilador amortiguado. */
function springAt(t: number) {
  const { stiffness, damping, mass } = SPRING.ui;
  const natural = Math.sqrt(stiffness / mass);
  const ratio = damping / (2 * Math.sqrt(stiffness * mass));
  const frequency = natural * Math.sqrt(1 - ratio ** 2);
  const decay = Math.exp(-ratio * natural * t);
  return (
    1 -
    decay * (Math.cos(frequency * t) + ((ratio * natural) / frequency) * Math.sin(frequency * t))
  );
}

/** Exposición múltiple: una huella cada 32 ms, como en una fotografía estroboscópica. */
const strobe = (position: (t: number) => number) =>
  Array.from({ length: FRAMES }, (_, frame) => (position(frame * 0.032) * 100).toFixed(2));

const TRACKS: {
  id: 'curve' | 'spring';
  frames: string[];
  transition: Transition;
}[] = [
  {
    id: 'curve',
    frames: strobe((t) => ease(Math.min(1, t / CURVE_SECONDS))),
    transition: { duration: CURVE_SECONDS, ease: EASE_EDITORIAL },
  },
  { id: 'spring', frames: strobe(springAt), transition: SPRING.ui },
];

function Track({ frames, children }: { frames: string[]; children?: React.ReactNode }) {
  return (
    <div className="relative h-14 sm:h-16">
      <div className="absolute inset-y-0 right-14 left-0 sm:right-16">
        {frames.map((left, index) => (
          <span
            key={index}
            className="absolute top-0 size-14 rounded-full border border-platinum sm:size-16"
            style={{ left: `${left}%`, opacity: (0.1 + (index / FRAMES) * 0.4).toFixed(2) }}
          />
        ))}
        {children}
      </div>
    </div>
  );
}

type Props = { copy: SpecimenCopy['motion']; interactive?: boolean };

export default function MotionSpecimen({ copy, interactive }: Props) {
  const [moved, setMoved] = useState(false);

  if (!interactive) {
    return (
      <div className="flex size-full flex-col justify-center gap-8 px-8 sm:gap-10 sm:px-10">
        {TRACKS.map((track) => (
          <Track key={track.id} frames={track.frames}>
            <span className="absolute top-0 left-full size-14 rounded-full bg-platinum sm:size-16" />
          </Track>
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="grid gap-10 sm:gap-14">
        {TRACKS.map((track) => (
          <div key={track.id}>
            <p className="mb-4 text-steel">{copy[track.id]}</p>
            <Track frames={track.frames}>
              <m.span
                className="absolute inset-0 block"
                initial={false}
                animate={{ x: moved ? '100%' : '0%' }}
                transition={track.transition}
              >
                <span className="absolute top-0 left-0 size-14 rounded-full bg-platinum sm:size-16" />
              </m.span>
            </Track>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-14">
        <Button onClick={() => setMoved((value) => !value)}>
          <span>{copy.play}</span>
        </Button>
        <p className="text-[0.95rem] text-steel">{copy.hint}</p>
      </div>
    </div>
  );
}
