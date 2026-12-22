import * as React from 'react';

import { cn } from '@/lib/utils';

export type InputProps = React.ComponentProps<'input'>;

/** Aspecto compartido por los campos de texto. */
const fieldStyles =
  'w-full rounded-lg border border-white/12 bg-well px-4 text-base text-platinum transition-[border-color,background-color] duration-300 placeholder:text-mist hover:border-white/25 focus-visible:border-platinum focus-visible:outline-1 focus-visible:outline-offset-0 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-fault/70';

function Input({ className, ...props }: InputProps) {
  return <input className={cn(fieldStyles, 'h-13', className)} {...props} />;
}

export { fieldStyles, Input };
