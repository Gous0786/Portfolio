"use client";

import { useId, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";
import type { Experience as ExperienceEntry } from "@/lib/types";

/** Shared with `ProjectCard`'s cover-image cross-fade so hover/focus reveals
 *  feel like one motion signature across the site. */
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

type ExperienceRowProps = {
  entry: ExperienceEntry;
  index: number;
  isOpen: boolean;
  onToggle: (id: string) => void;
};

const panelVariants: Variants = {
  collapsed: { height: 0, opacity: 0 },
  open: {
    height: "auto",
    opacity: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

function ExperienceRow({ entry, index, isOpen, onToggle }: ExperienceRowProps) {
  const reduce = useReducedMotion();
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className={cn("border-t border-line", index === 0 && "border-t-0")}>
      <h3 className="m-0">
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(entry.id)}
          className={cn(
            "group flex w-full flex-col gap-3 py-6 text-left transition-transform duration-300",
            "hover:translate-x-2 focus-visible:translate-x-2",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4",
            "md:flex-row md:items-center md:gap-6 md:py-8",
          )}
        >
          <span className="label shrink-0 md:w-40">
            {entry.start} &mdash; {entry.end}
          </span>

          <span className="flex-1">
            {entry.logo && (
              <span className="mb-3 inline-flex w-fit items-center bg-logo-plate px-2.5 py-1.5">
                <Image
                  src={entry.logo.src}
                  alt={entry.logo.alt}
                  width={entry.logo.width}
                  height={entry.logo.height}
                  className={cn(
                    "h-[22px] w-auto object-contain",
                    // Monochrome at rest so a full-colour brand mark doesn't
                    // puncture the palette; true colour reveals with the same
                    // row hover/focus that lights up the company name.
                    //
                    // The mark rides a permanently-dark plate (--logo-plate)
                    // rather than being inverted in the light theme: its icon
                    // fills are near-white, so a cream ground swallows it, and
                    // inverting kept it legible at rest only by hue-shifting
                    // the brand yellow to blue the moment colour returned.
                    "grayscale transition-[filter]",
                    reduce ? "duration-0" : "duration-500",
                    EASE,
                    "group-hover:grayscale-0 group-focus-visible:grayscale-0",
                  )}
                />
              </span>
            )}
            <span
              className={cn(
                "display-md block text-fg transition-colors duration-300",
                "group-hover:text-accent",
                isOpen && "text-accent",
              )}
            >
              {entry.company}
              {entry.href && (
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={(e) => e.stopPropagation()}
                  className="ml-3 inline-block align-middle text-lg text-fg-muted no-underline transition-colors duration-300 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  aria-label={`Visit ${entry.company} (opens in new tab)`}
                >
                  &#8599;
                </a>
              )}
            </span>
            <span className="mt-1 block text-sm text-fg-dim md:text-base">
              {entry.role}
              {entry.location ? ` · ${entry.location}` : ""}
            </span>
          </span>

          <span
            aria-hidden="true"
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center border border-line font-mono text-base text-fg-dim transition-all duration-300",
              "group-hover:border-line-strong group-hover:text-accent",
              isOpen && "rotate-45 border-line-strong text-accent",
            )}
          >
            +
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduce ? "open" : "collapsed"}
            animate="open"
            exit={reduce ? "open" : "collapsed"}
            variants={panelVariants}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-8 pb-8 md:pb-10 md:pl-40">
              <ul className="flex flex-col gap-4">
                {entry.points.map((point, i) => (
                  <li
                    key={`${entry.id}-${i}`}
                    className="flex items-start gap-3 text-sm leading-relaxed text-fg-dim md:text-base"
                  >
                    <span className="label mt-0.5 shrink-0 text-fg-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {entry.highlight && (
                <a
                  href={entry.highlight.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${entry.highlight.label} (opens in new tab)`}
                  className="group/highlight flex w-fit max-w-full items-center gap-4 border border-line-strong px-4 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-fg transition-colors duration-300 hover:border-accent hover:bg-surface hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:text-sm"
                >
                  <span aria-hidden="true" className="text-fg-muted">
                    {"//"}
                  </span>
                  <span>{entry.highlight.label}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/highlight:translate-x-0.5 group-hover/highlight:-translate-y-0.5"
                  >
                    &#8599;
                  </span>
                </a>
              )}

              {entry.stack.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {entry.stack.map((tech) => (
                    <Chip key={`${entry.id}-${tech}`}>{tech}</Chip>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Interactive timeline / accordion — client component for hover + expand
 * state. More than one row may be open at a time; the first entry starts
 * expanded.
 */
export function Experience() {
  const { experience } = content;
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(experience[0] ? [experience[0].id] : []),
  );

  function toggle(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <Section id="experience" eyebrow="02 / EXPERIENCE" title="Where I've worked">
      <div className="border-b border-line">
        {experience.map((entry, index) => (
          <ExperienceRow
            key={entry.id}
            entry={entry}
            index={index}
            isOpen={openIds.has(entry.id)}
            onToggle={toggle}
          />
        ))}
      </div>
    </Section>
  );
}
