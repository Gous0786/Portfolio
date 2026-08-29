"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  /** Seconds for one full loop. */
  speed?: number;
  reverse?: boolean;
  className?: string;
};

function MarqueeTrack({ items }: { items: string[] }) {
  return (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="label flex items-center gap-6 whitespace-nowrap text-fg-dim"
        >
          {item}
          <span className="text-ascii">✦</span>
        </span>
      ))}
    </div>
  );
}

/**
 * Infinite horizontal ticker used as a divider between sections. Renders
 * `items` twice back-to-back and translates the track from 0% to -50% of its
 * own width, which — because the content is duplicated — loops seamlessly.
 */
export function Marquee({ items, speed = 24, reverse = false, className }: MarqueeProps) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn("overflow-hidden border-y border-line py-4", className)}
    >
      <motion.div
        className="flex w-max items-center"
        animate={
          reduce
            ? undefined
            : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }
        }
        transition={
          reduce
            ? undefined
            : { duration: speed, ease: "linear", repeat: Infinity }
        }
      >
        <MarqueeTrack items={items} />
        <MarqueeTrack items={items} />
      </motion.div>
    </div>
  );
}
