"use client";

import { useState, type FocusEvent } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/lib/types";

type AchievementCardProps = {
  achievement: Achievement;
};

// Identical to ProjectCard's cover-reveal easing — one hover-to-colour
// gesture for every photo on the site, not a second one invented here.
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * One award tile: photo greyscale at rest, full colour on hover or keyboard
 * focus. Split out as its own client component so `Achievements` can stay a
 * server component — `motion.*` can't be reached from there directly, but a
 * plain useState + useReducedMotion card can.
 *
 * Renders as a link only when `href` is present; today none of the entries
 * have one, so hover/focus is bound to the tile itself (mirroring
 * `ProjectCard`) rather than to an anchor, so the reveal still works on an
 * inert card.
 */
export function AchievementCard({ achievement }: AchievementCardProps) {
  const reduce = useReducedMotion();
  const { title, event, detail, year, href, image } = achievement;

  const [hovering, setHovering] = useState(false);
  const [focusing, setFocusing] = useState(false);
  const active = hovering || focusing;

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusing(false);
    }
  }

  const transitionDuration = reduce ? "duration-0" : "duration-500";

  const sharedProps = {
    className: cn(
      "flex h-full flex-col border border-line bg-bg text-left transition-colors duration-300",
      active && "border-line-strong bg-surface",
      href &&
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    ),
    onMouseEnter: () => setHovering(true),
    onMouseLeave: () => setHovering(false),
    onFocus: () => setFocusing(true),
    onBlur: handleBlur,
  };

  const body = (
    <>
      {image && (
        // Fixed ratio so the mixed portrait/landscape sources still sit in a
        // tidy row; `objectPosition` re-centres each crop on its subject
        // since none of the photos are framed dead-centre.
        <div className="relative aspect-[4/3] overflow-hidden border-b border-line">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            style={{ objectPosition: image.objectPosition }}
            className={cn(
              "object-cover transition-[filter]",
              transitionDuration,
              EASE,
              active ? "grayscale-0" : "grayscale",
            )}
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2 p-6">
        <span className="label">{year}</span>
        <h3 className="display-md text-fg">{title}</h3>
        <p className="text-sm leading-relaxed text-fg-dim md:text-base">{event}</p>
        <p className="text-xs leading-relaxed text-fg-muted md:text-sm">{detail}</p>
      </div>

      {href && (
        <span
          aria-hidden="true"
          className={cn(
            "label mx-6 mb-6 inline-flex w-fit items-center gap-1.5 text-fg-dim transition-colors duration-300",
            active && "text-accent",
          )}
        >
          View
          <span
            className={cn(
              "inline-block transition-transform duration-300",
              EASE,
              active && "translate-x-0.5 -translate-y-0.5",
            )}
          >
            &#8599;
          </span>
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`${title} — ${event} (opens in new tab)`}
        {...sharedProps}
      >
        {body}
      </a>
    );
  }

  return <article {...sharedProps}>{body}</article>;
}
