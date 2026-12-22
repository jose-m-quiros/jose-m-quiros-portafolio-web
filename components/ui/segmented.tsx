'use client';

import { SPRING } from '@/lib/motion';
import { cn } from '@/lib/utils';
import * as RadioGroup from '@radix-ui/react-radio-group';
import * as m from 'framer-motion/m';
import { useId } from 'react';

type Props<T extends string> = {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
  className?: string;
};

/** Selector de una opción entre varias, con un indicador que se desliza hasta la elegida. */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: Props<T>) {
  const indicator = useId();

  return (
    <RadioGroup.Root
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        const option = options.find((item) => item.value === next);
        if (option) onChange(option.value);
      }}
      orientation="horizontal"
      className={cn(
        'inline-flex max-w-full overflow-x-auto rounded-full [scrollbar-width:none] border border-white/10 bg-well p-1',
        className
      )}
    >
      {options.map((option) => (
        <RadioGroup.Item
          key={option.value}
          value={option.value}
          className="relative min-h-9 flex-1 rounded-full px-2.5 sm:px-3.5 text-sm font-medium whitespace-nowrap text-steel transition-colors duration-300 hover:text-platinum data-[state=checked]:text-platinum"
        >
          {option.value === value && (
            <m.span
              layoutId={indicator}
              transition={SPRING.ui}
              className="absolute inset-0 rounded-full border border-white/10 bg-lifted"
            />
          )}
          <span className="relative">{option.label}</span>
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
