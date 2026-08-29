"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";

const TYPE_PHRASES = [
  content.profile.role,
  "building distributed systems",
  "open to work",
];

const TYPE_SPEED = 55;
const DELETE_SPEED = 30;
const HOLD_MS = 1400;

/**
 * Small terminal-style line that types out a rotating list of phrases.
 * Purely decorative — marked aria-hidden, with a static aria-live-off
 * fallback text for anyone relying on assistive tech. Freezes to the
 * first phrase under reduced-motion.
 */
function Typewriter({ reduce }: { reduce: boolean }) {
  const [typed, setTyped] = useState("");

  // Derived at render rather than set from the effect: a mid-session
  // reduced-motion change is reflected immediately, and React never sees a
  // cascading setState-inside-an-effect.
  const text = reduce ? TYPE_PHRASES[0] : typed;

  useEffect(() => {
    if (reduce) return;

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const phrase = TYPE_PHRASES[phraseIndex];

      if (!deleting) {
        charIndex += 1;
        setTyped(phrase.slice(0, charIndex));
        if (charIndex >= phrase.length) {
          deleting = true;
          timeoutId = setTimeout(tick, HOLD_MS);
          return;
        }
        timeoutId = setTimeout(tick, TYPE_SPEED);
      } else {
        charIndex -= 1;
        setTyped(phrase.slice(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % TYPE_PHRASES.length;
          timeoutId = setTimeout(tick, TYPE_SPEED * 4);
          return;
        }
        timeoutId = setTimeout(tick, DELETE_SPEED);
      }
    };

    timeoutId = setTimeout(tick, TYPE_SPEED);

    return () => clearTimeout(timeoutId);
  }, [reduce]);

  return (
    <div
      className="inline-flex items-center gap-2 border border-line bg-surface px-3 py-2 font-mono text-xs text-fg-dim sm:text-sm"
      aria-hidden="true"
    >
      <span className="text-ascii-hot">$</span>
      <span>{text}</span>
      <span className={cn("text-ascii-hot", reduce ? "opacity-100" : "animate-pulse")}>
        ▌
      </span>
    </div>
  );
}

const LINE_TRANSITION = { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const };

export function Hero() {
  const reduce = useReducedMotion();
  const scopeRef = useRef<HTMLDivElement>(null);

  return (
    <Section id="top" bare className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Faint dotted grid, masked so it fades toward the edges */}
      <div
        aria-hidden="true"
        className="grid-backdrop pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 0%, transparent 75%)",
        }}
      />

      <div ref={scopeRef} className="container-x relative flex flex-1 flex-col justify-center py-32 md:py-40">
        {/* Meta row */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted sm:text-sm"
        >
          <span>{content.profile.role}</span>
          <span aria-hidden="true" className="text-line-strong">
            /
          </span>
          <span>{content.profile.location}</span>
          <span aria-hidden="true" className="text-line-strong">
            /
          </span>
          <span className="text-ascii-hot">{content.profile.status}</span>
        </motion.div>

        {/* Headline — mask reveal, one line per word-group */}
        <h1 className="display-xl text-fg">
          {content.profile.headline.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduce ? undefined : { y: "100%" }}
                animate={reduce ? undefined : { y: "0%" }}
                transition={{
                  ...LINE_TRANSITION,
                  delay: reduce ? 0 : 0.15 + i * 0.09,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Typewriter + CTAs */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 16 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
            delay: reduce ? 0 : 0.15 + content.profile.headline.length * 0.09 + 0.25,
          }}
          className="mt-10 flex flex-col gap-8 md:mt-14"
        >
          <Typewriter reduce={!!reduce} />
          <span className="sr-only" aria-live="off">
            Currently: {TYPE_PHRASES.join(", ")}
          </span>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${content.profile.email}`}
              className="group relative inline-flex items-center gap-3 overflow-hidden bg-accent px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Get in touch</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <a
              href="#work"
              className="group relative inline-flex items-center gap-3 overflow-hidden border border-line-strong px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>See the work</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
              >
                ↓
              </span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0 }}
        animate={reduce ? undefined : { opacity: 1 }}
        transition={{ duration: 0.8, delay: reduce ? 0 : 1.1 }}
        className="relative mb-8 flex flex-col items-center gap-3 self-center"
      >
        <span className="label">Scroll</span>
        <span
          aria-hidden="true"
          className="relative h-10 w-px overflow-hidden bg-line"
        >
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-ascii-hot"
            animate={
              reduce
                ? undefined
                : { y: ["-100%", "200%"] }
            }
            transition={
              reduce
                ? undefined
                : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </span>
      </motion.div>
    </Section>
  );
}
