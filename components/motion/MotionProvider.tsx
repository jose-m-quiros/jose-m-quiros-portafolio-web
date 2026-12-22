'use client';

import { SPRING } from '@/lib/motion';
import { LazyMotion, MotionConfig } from 'framer-motion';

const loadFeatures = () => import('./features').then((module) => module.default);

/** Carga el motor de animación aparte del primer paquete y respeta «reducir movimiento». */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={SPRING.ui}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
