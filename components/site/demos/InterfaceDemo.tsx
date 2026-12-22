'use client';

import { Segmented } from '@/components/ui/segmented';
import { SPRING } from '@/lib/motion';
import type { InterfaceCopy } from '@/lib/types';
import { cn } from '@/lib/utils';
import * as Switch from '@radix-ui/react-switch';
import * as m from 'framer-motion/m';
import { useId, useState } from 'react';

type Density = 'comfortable' | 'compact';

/** Controles reales del sistema aplicados a una lista: densidad y retícula de 8px. */
export default function InterfaceDemo({ copy }: { copy: InterfaceCopy }) {
  const [density, setDensity] = useState<Density>('comfortable');
  const [grid, setGrid] = useState(false);
  const switchId = useId();

  return (
    <div className="relative overflow-hidden rounded-lg border border-white/8 bg-well p-4 sm:p-6">
      <m.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: grid ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.07)_1px,transparent_1px)] bg-size-[8px_8px]"
      />
      <div className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <Segmented
          label={copy.density}
          value={density}
          onChange={setDensity}
          options={[
            { value: 'comfortable', label: copy.comfortable },
            { value: 'compact', label: copy.compact },
          ]}
        />
        <div className="flex items-center gap-3">
          <label htmlFor={switchId} className="cursor-pointer text-sm text-steel">
            {copy.grid}
          </label>
          <Switch.Root
            id={switchId}
            checked={grid}
            onCheckedChange={setGrid}
            className="flex h-6 w-11 items-center rounded-full border border-white/15 bg-lifted p-0.5 transition-colors duration-300 data-[state=checked]:justify-end data-[state=checked]:bg-steel"
          >
            <Switch.Thumb asChild>
              <m.span
                layout
                transition={SPRING.ui}
                className="block size-4.5 rounded-full bg-platinum"
              />
            </Switch.Thumb>
          </Switch.Root>
        </div>
      </div>

      <ul className="relative mt-5 h-[13.5rem]">
        {copy.rows.map((row) => (
          <m.li
            key={row.name}
            layout="position"
            transition={SPRING.ui}
            className={cn(
              'flex items-center justify-between gap-4 border-t border-white/8',
              density === 'comfortable' ? 'h-18' : 'h-11'
            )}
          >
            <span>{row.name}</span>
            <span className="text-[0.95rem] text-steel">{row.detail}</span>
          </m.li>
        ))}
      </ul>
    </div>
  );
}
