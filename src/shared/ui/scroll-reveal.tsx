"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type ScrollRevealProps = Readonly<{
  children: ReactNode;
  delay?: number;
}>;

export function ScrollReveal({ children, delay = 0 }: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 36, filter: "blur(4px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      // Trigger after a section is meaningfully inside the viewport, not at its first pixel.
      viewport={{
        once: true,
        amount: 0.28,
        margin: "0px 0px -14% 0px",
      }}
      transition={{
        duration: 0.72,
        ease: "easeOut",
        delay: shouldReduceMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}
