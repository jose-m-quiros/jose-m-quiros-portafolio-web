'use client';

import { SPRING } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { useReducedMotion, useSpring } from 'framer-motion';
import * as m from 'framer-motion/m';

type Props = { children: React.ReactNode; className?: string; innerClassName?: string };

const halo =
  'pointer-events-none absolute -top-72 -left-72 size-144 rounded-full opacity-0 transition-opacity duration-700 ease-editorial group-hover/card:opacity-100';

/**
 * Superficie con luz que sigue al puntero. El borde de 1px deja ver un halo que se
 * desplaza con transform detrás de la tarjeta, así que no hay repintado de gradientes.
 */
export default function SpotlightCard({ children, className, innerClassName }: Props) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, SPRING.light);
  const y = useSpring(0, SPRING.light);

  const locate = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    return [event.clientX - bounds.left, event.clientY - bounds.top] as const;
  };

  const enter = (event: React.PointerEvent<HTMLDivElement>) => {
    const [left, top] = locate(event);
    x.jump(left);
    y.jump(top);
  };

  const follow = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const [left, top] = locate(event);
    x.set(left);
    y.set(top);
  };

  return (
    <div
      onPointerEnter={enter}
      onPointerMove={follow}
      className={cn(
        'group/card relative isolate overflow-hidden rounded-panel bg-white/8 p-px shadow-panel transition-colors duration-500 hover:bg-white/12',
        className
      )}
    >
      <m.span
        aria-hidden="true"
        className={cn(halo, 'bg-[radial-gradient(closest-side,rgb(255_255_255/0.5),transparent)]')}
        style={{ x, y }}
      />
      <div
        className={cn(
          'relative h-full overflow-hidden rounded-[calc(var(--radius-panel)-1px)] bg-surface',
          innerClassName
        )}
      >
        <m.span
          aria-hidden="true"
          className={cn(
            halo,
            'bg-[radial-gradient(closest-side,rgb(255_255_255/0.055),transparent)]'
          )}
          style={{ x, y }}
        />
        {children}
      </div>
    </div>
  );
}
