'use client';

import { overlay, panel } from '@/lib/motion';
import { cn } from '@/lib/utils';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { X } from 'lucide-react';
import { useRef } from 'react';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  closeLabel: string;
  children: React.ReactNode;
  className?: string;
  onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
};

/**
 * Diálogo accesible de Radix (foco atrapado, Escape, retorno del foco) con entrada y salida
 * de Framer Motion. El contenido debe incluir ModalTitle.
 */
export function Modal({ open, onOpenChange, closeLabel, children, className, onKeyDown }: Props) {
  // Se abre sin Dialog.Trigger, así que el diálogo recuerda a quién devolver el foco.
  const returnFocus = useRef<HTMLElement | null>(null);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <m.div
                className="fixed inset-0 z-60 bg-canvas/85 backdrop-blur-sm"
                variants={overlay}
                initial="hidden"
                animate="visible"
                exit="exit"
              />
            </DialogPrimitive.Overlay>
            <div className="pointer-events-none fixed inset-0 z-70 grid items-end justify-items-center sm:items-center sm:p-6">
              <DialogPrimitive.Content
                asChild
                forceMount
                aria-describedby={undefined}
                onKeyDown={onKeyDown}
                onOpenAutoFocus={(event) => {
                  if (document.activeElement instanceof HTMLElement) {
                    returnFocus.current = document.activeElement;
                  }
                  // El foco inicial va al diálogo, para que se anuncie el título.
                  event.preventDefault();
                  if (event.currentTarget instanceof HTMLElement) event.currentTarget.focus();
                }}
                onCloseAutoFocus={(event) => {
                  event.preventDefault();
                  returnFocus.current?.focus({ preventScroll: true });
                }}
              >
                <m.div
                  className={cn(
                    'pointer-events-auto relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-panel border border-white/12 bg-surface shadow-panel focus:outline-none sm:max-h-[calc(100dvh-3rem)] sm:rounded-panel',
                    className
                  )}
                  variants={panel}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {children}
                  <DialogPrimitive.Close
                    aria-label={closeLabel}
                    className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full border border-white/12 bg-raised/90 text-steel transition-colors duration-300 hover:border-white/30 hover:text-platinum sm:top-4 sm:right-4"
                  >
                    <X aria-hidden="true" size={18} strokeWidth={1.75} />
                  </DialogPrimitive.Close>
                </m.div>
              </DialogPrimitive.Content>
            </div>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}

export const ModalTitle = DialogPrimitive.Title;
