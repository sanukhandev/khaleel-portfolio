import type { Transition, Variants } from "framer-motion";

export const EASE_EDITORIAL: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const EASE_SUBTLE: [number, number, number, number] = [
  0.25, 0.1, 0.25, 1,
];

export const TRANSITION_BASE: Transition = {
  duration: 0.65,
  ease: EASE_EDITORIAL,
};

export const TRANSITION_SLOW: Transition = {
  duration: 0.85,
  ease: EASE_EDITORIAL,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_BASE,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.04,
    },
  },
};
