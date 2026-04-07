"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const motionProps = (reduceMotion: boolean | null) =>
  reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 } as const,
        whileInView: { opacity: 1, y: 0 } as const,
        viewport: { once: true, margin: "-80px" } as const,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
};

export function Reveal({ children, className, as = "div" }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const props = { className, ...motionProps(reduceMotion) };

  if (as === "section") {
    return <motion.section {...props}>{children}</motion.section>;
  }
  return <motion.div {...props}>{children}</motion.div>;
}
