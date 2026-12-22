'use client';

import { Button } from '@/components/ui/button';
import { swap } from '@/lib/motion';
import type { SubmitCopy } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Check, LoaderCircle, RotateCw, type LucideIcon } from 'lucide-react';

export type SubmitStatus = keyof SubmitCopy;

const ICONS: Record<SubmitStatus, LucideIcon | null> = {
  idle: null,
  sending: LoaderCircle,
  success: Check,
  error: RotateCw,
};

type Props = {
  status: SubmitStatus;
  copy: SubmitCopy;
  type?: 'submit' | 'button';
  className?: string;
};

/** Botón de ancho fijo que cuenta el estado del envío en el mismo lugar donde se pulsó. */
export default function SubmitButton({ status, copy, type = 'submit', className }: Props) {
  const Icon = ICONS[status];

  return (
    <Button
      type={type}
      size="lg"
      aria-disabled={status === 'sending'}
      className={cn('w-64', className)}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={status}
          variants={swap}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex items-center justify-center gap-2.5"
        >
          {Icon && (
            <Icon
              aria-hidden="true"
              size={18}
              strokeWidth={2.25}
              className={status === 'sending' ? 'animate-spin' : undefined}
            />
          )}
          {copy[status]}
        </m.span>
      </AnimatePresence>
    </Button>
  );
}
