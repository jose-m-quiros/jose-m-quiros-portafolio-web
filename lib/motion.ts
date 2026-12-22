import type { Transition, Variants } from 'framer-motion';

/** Desaceleración editorial: arranca con decisión y se asienta sin rebote. */
export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const SPRING = {
  /** Paneles, indicadores y cambios de estado. */
  ui: { type: 'spring', stiffness: 260, damping: 28, mass: 0.8 },
  /** Luz e inclinación que siguen al puntero: más peso, llegada más lenta. */
  light: { stiffness: 110, damping: 24, mass: 0.9 },
} as const satisfies Record<string, Transition>;

/** Contenedor que escalona la entrada de sus hijos. */
export const stagger = (each = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: each, delayChildren: delay } },
});

/** Los titulares ganan luz en lugar de aparecer: se pueden leer desde el primer pintado. */
export const illuminate: Variants = {
  hidden: { opacity: 0.25, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE_EDITORIAL } },
};

export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE_EDITORIAL } },
};

export const overlay: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.35, ease: EASE_EDITORIAL } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeOut' } },
};

export const panel: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: SPRING.ui },
  exit: { opacity: 0, y: 16, scale: 0.99, transition: { duration: 0.2, ease: 'easeOut' } },
};

/** Sustitución de un contenido por otro en el mismo lugar. */
export const swap: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_EDITORIAL } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.18, ease: 'easeOut' } },
};
