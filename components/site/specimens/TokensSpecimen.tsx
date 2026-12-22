'use client';

import type { SpecimenCopy } from '@/lib/types';
import { cn } from '@/lib/utils';
import * as RadioGroup from '@radix-ui/react-radio-group';
import { useState } from 'react';

/** Las cinco superficies de app/globals.css, de la más profunda a la más elevada. */
const SURFACES = [
  { name: 'canvas', hex: '#09090b' },
  { name: 'well', hex: '#0c0c0f' },
  { name: 'surface', hex: '#111114' },
  { name: 'raised', hex: '#16161a' },
  { name: 'lifted', hex: '#1e1e23' },
] as const;
const TEXT = '#f4f4f5';

type Hex = (typeof SURFACES)[number]['hex'] | typeof TEXT;

/** Luminancia relativa según WCAG 2.2. */
function luminance(hex: Hex) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contrast = (a: Hex, b: Hex) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((light + 0.05) / (dark + 0.05)).toFixed(1);
};

type Props = { copy: SpecimenCopy['tokens']; interactive?: boolean };

export default function TokensSpecimen({ copy, interactive }: Props) {
  const [selected, setSelected] = useState<string>('surface');
  const current = SURFACES.find((item) => item.name === selected) ?? SURFACES[0];

  if (!interactive) {
    return (
      <div className="relative size-full overflow-hidden">
        {SURFACES.map((surface, index) => (
          <div
            key={surface.name}
            className="absolute inset-0 rounded-tl-panel border-t border-l border-white/14 transition-transform duration-1000 ease-editorial group-hover/tile:translate-x-[calc(var(--i)*0.35rem)] group-hover/tile:translate-y-[calc(var(--i)*0.35rem)]"
            style={
              {
                '--i': index,
                background: surface.hex,
                left: `${index * 11}%`,
                top: `${index * 13}%`,
              } as React.CSSProperties
            }
          />
        ))}
        <p className="absolute right-[9%] bottom-[7%] text-[clamp(4rem,8vw,7rem)] leading-none font-medium tracking-[-0.05em] [font-stretch:112%]">
          Aa
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6">
      <div
        className="flex min-h-64 flex-col justify-between rounded-panel border border-white/12 p-6 transition-colors duration-700 ease-editorial sm:min-h-80 sm:p-10"
        style={{ background: current.hex }}
      >
        <p className="text-[clamp(4.5rem,14vw,10rem)] leading-none font-medium tracking-[-0.05em] [font-stretch:112%]">
          Aa
        </p>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-1">
          <p className="text-steel">{copy.type}</p>
          <p aria-live="polite" className="tabular-nums">
            {copy.contrast}: {contrast(TEXT, current.hex)}:1
          </p>
        </div>
      </div>
      <RadioGroup.Root
        aria-label={copy.hint}
        value={selected}
        onValueChange={setSelected}
        orientation="horizontal"
        className="grid grid-cols-5 gap-2 sm:gap-3"
      >
        {SURFACES.map((surface) => (
          <RadioGroup.Item
            key={surface.name}
            value={surface.name}
            aria-label={`${copy.surface} ${surface.name}, ${surface.hex}`}
            className="group/swatch text-left"
          >
            <span
              className={cn(
                'block h-16 rounded-md border border-white/12 transition-colors duration-300 group-hover/swatch:border-white/35 group-data-[state=checked]/swatch:border-platinum sm:h-20'
              )}
              style={{ background: surface.hex }}
            />
            <span className="mt-2 block truncate text-sm">{surface.name}</span>
            <span className="block text-sm text-mist max-sm:hidden">{surface.hex}</span>
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>
    </div>
  );
}
