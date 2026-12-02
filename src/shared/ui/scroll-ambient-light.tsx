"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function ScrollAmbientLight() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], [-72, 196]);

  return (
    <motion.div
      className="scroll-ambient-light"
      aria-hidden="true"
      style={shouldReduceMotion ? undefined : { y }}
    />
  );
}
