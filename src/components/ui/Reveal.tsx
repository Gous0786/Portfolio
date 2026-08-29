"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  /** Seconds of delay — use to stagger siblings manually. */
  delay?: number;
  /** Distance travelled on entry, in px. */
  y?: number;
  className?: string;
  as?: "div" | "li" | "span" | "p";
};

/**
 * Scroll-triggered entrance. Animates once, respects reduced-motion, and is the
 * only place entrance easing/duration is defined — keep every section using it
 * so the whole page shares one motion signature.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.75,
        delay: reduce ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <MotionTag
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={variants}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Parent that staggers `Reveal`-less children. Use with `RevealItem`
 * when you want one viewport trigger to cascade a list.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduce ? 0 : stagger } },
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export const revealItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

type RevealItemProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "p" | "span" | "article";
};

/**
 * A single staggered child of `RevealGroup`.
 *
 * Exists because `motion.p` and friends are produced by a client-only factory,
 * so a Server Component cannot reference them directly — it can only *render*
 * an already-declared client component. Sections stay server-rendered by
 * composing this instead of reaching for `motion.*` themselves.
 */
export function RevealItem({
  children,
  className,
  as = "div",
}: RevealItemProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      variants={reduce ? reducedItemVariants : revealItemVariants}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  );
}

const reducedItemVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0 } },
};
