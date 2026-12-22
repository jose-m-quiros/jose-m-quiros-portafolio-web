'use client';

import { rise, stagger } from '@/lib/motion';
import * as m from 'framer-motion/m';

type Props = { children: React.ReactNode; className?: string };

const viewport = { once: true, amount: 0.15 } as const;

/** Entrada única al llegar con el desplazamiento. */
export function Reveal({ children, className }: Props) {
  return (
    <m.div
      data-reveal
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      {children}
    </m.div>
  );
}

/** Grupo cuyos RevealItem entran escalonados. */
export function RevealGroup({ children, className }: Props) {
  return (
    <m.div
      className={className}
      variants={stagger(0.09)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      {children}
    </m.div>
  );
}

export function RevealItem({ children, className }: Props) {
  return (
    <m.div data-reveal className={className} variants={rise}>
      {children}
    </m.div>
  );
}
