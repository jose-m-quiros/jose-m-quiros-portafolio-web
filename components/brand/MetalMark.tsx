'use client';

import { EASE_EDITORIAL, SPRING } from '@/lib/motion';
import { cn } from '@/lib/utils';
import {
  animate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import * as m from 'framer-motion/m';
import { useEffect } from 'react';
import { MARK_MASK, MARK_PATH, MARK_VIEWBOX } from './mark-path';

const mask: React.CSSProperties = {
  maskImage: MARK_MASK,
  WebkitMaskImage: MARK_MASK,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
};

/**
 * La marca como pieza de metal. La silueta es una máscara fija; lo que se mueve detrás son
 * capas de luz, con transform y opacity. La luz sigue al puntero o, en táctil, al desplazamiento.
 */
export default function MetalMark({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Posición del puntero respecto al centro de la ventana, de -1 a 1.
  const pointerX = useSpring(0, SPRING.light);
  const pointerY = useSpring(0, SPRING.light);
  const sweep = useMotionValue(-75);

  const lightX = useTransform(() => `${pointerX.get() * 26}%`);
  const lightY = useTransform(() => `${pointerY.get() * 22 + Math.min(scrollY.get(), 900) / 24}%`);
  const glintX = useTransform(
    () => `${sweep.get() - pointerX.get() * 22 + Math.min(scrollY.get(), 900) / 20}%`
  );
  const rotateX = useTransform(() => pointerY.get() * -7);
  const rotateY = useTransform(() => pointerX.get() * 9);

  useEffect(() => {
    if (reduceMotion) {
      sweep.set(6);
      return;
    }

    const intro = animate(sweep, 6, { duration: 2.4, delay: 0.25, ease: EASE_EDITORIAL });
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', follow, { passive: true });
    return () => {
      intro.stop();
      window.removeEventListener('pointermove', follow);
    };
  }, [pointerX, pointerY, reduceMotion, sweep]);

  return (
    <div
      aria-hidden="true"
      className={cn('relative perspective-[1400px]', className)}
      style={{ aspectRatio: `${MARK_VIEWBOX.width} / ${MARK_VIEWBOX.height}` }}
    >
      <div className="absolute -inset-[35%] bg-[radial-gradient(closest-side,rgb(255_255_255/0.055),transparent)]" />

      <m.div className="absolute inset-0" style={{ rotateX, rotateY }}>
        <div className="absolute inset-0 overflow-hidden" style={mask}>
          <div className="absolute inset-0 bg-[linear-gradient(148deg,#3b3b42_0%,#141417_30%,#2c2c32_52%,#101013_74%,#34343a_100%)]" />
          <m.div
            className="absolute -inset-1/2 bg-[radial-gradient(38%_38%_at_50%_42%,rgb(244_244_245/0.92),rgb(161_161_170/0.38)_48%,transparent_100%)]"
            style={{ x: lightX, y: lightY }}
          />
          <m.div
            className="absolute -inset-y-1/4 -inset-x-1/2 bg-[linear-gradient(112deg,transparent_41%,rgb(255_255_255/0.18)_45%,rgb(255_255_255/0.95)_49.5%,rgb(255_255_255/0.22)_53%,transparent_58%)]"
            style={{ x: glintX }}
          />
        </div>

        <svg
          viewBox={`0 0 ${MARK_VIEWBOX.width} ${MARK_VIEWBOX.height}`}
          className="absolute inset-0 size-full overflow-visible"
        >
          <defs>
            <linearGradient id="mark-edge" x1="0" y1="0" x2="0.7" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
              <stop offset="0.45" stopColor="#fff" stopOpacity="0.14" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path d={MARK_PATH} fill="none" stroke="url(#mark-edge)" strokeWidth="0.8" />
        </svg>
      </m.div>
    </div>
  );
}
