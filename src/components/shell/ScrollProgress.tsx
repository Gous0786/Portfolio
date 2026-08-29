"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * 1px fixed bar tracking scroll completion across the whole document.
 * Sits above the nav (which sits above page content) so it's always visible.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX: reduce ? scrollYProgress : smoothed,
        transformOrigin: "left",
      }}
      className="fixed inset-x-0 top-0 z-[60] h-px bg-accent"
    />
  );
}
