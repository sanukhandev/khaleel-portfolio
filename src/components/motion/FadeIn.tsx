"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { EASE_EDITORIAL, VIEWPORT_ONCE } from "@/lib/motion";

interface FadeInProps extends HTMLMotionProps<"div"> {
  delay?: number;
  y?: number;
  duration?: number;
}

export function FadeIn({
  children,
  delay = 0,
  y = 18,
  duration = 0.65,
  className,
  ...rest
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
