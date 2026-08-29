"use client";

import { useState, type FocusEvent } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";
import { AsciiImage } from "./AsciiImage";
import { Chip } from "@/components/ui/Chip";

export type ProjectCardProps = {
  project: Project;
  className?: string;
};

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/**
 * One project tile: ASCII transcode at rest, real cover image on hover or
 * keyboard focus. The whole card becomes a stretched link when the project
 * has at least one link; with none, it renders as an inert tile.
 */
export function ProjectCard({ project, className }: ProjectCardProps) {
  const reduce = useReducedMotion();
  const { index, title, tagline, description, year, stack, cover, asciiOverride, links, featured } = project;

  const [hovering, setHovering] = useState(false);
  const [focusing, setFocusing] = useState(false);
  const active = hovering || focusing;

  const primaryLink = links?.[0];
  const hasLinks = Boolean(primaryLink);
  const extraLinks = links && links.length > 1 ? links : [];

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusing(false);
    }
  }

  const transitionDuration = reduce ? "duration-0" : "duration-500";

  return (
    <article
      className={cn(
        "relative flex flex-col border border-line bg-bg transition-colors duration-300",
        active && "border-line-strong",
        className,
      )}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocusing(true)}
      onBlur={handleBlur}
    >
      {/* Media */}
      <div
        className={cn(
          "relative overflow-hidden border-b border-line",
          featured ? "aspect-[16/9]" : "aspect-[4/3]",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 transition-[opacity,filter]",
            transitionDuration,
            EASE,
            active ? "opacity-0" : "opacity-100",
            !reduce && (active ? "blur-sm" : "blur-none"),
          )}
        >
          <AsciiImage
            src={cover}
            override={asciiOverride}
            cols={featured ? 96 : 64}
            active={active}
            className="h-full w-full"
          />
        </div>

        <div
          className={cn(
            "absolute inset-0 transition-[opacity,filter]",
            transitionDuration,
            EASE,
            active ? "opacity-100 grayscale-0" : "opacity-0 grayscale",
          )}
        >
          <Image
            src={cover}
            alt={title}
            fill
            sizes={featured ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
            className="object-cover"
          />
        </div>

        {/* Overlay chrome — decorative, always passes clicks through to the stretched link. */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-3 md:p-4">
          <div className="flex items-start justify-between font-mono text-xs text-fg-dim md:text-sm">
            <span>{index}</span>
            <span>{year}</span>
          </div>
          <span
            className={cn(
              "label transition-colors duration-300",
              active && hasLinks && "text-ascii-hot",
            )}
          >
            {active && hasLinks ? "Click to open" : "Hover to reveal"}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <div>
          <h3 className="display-md text-fg">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-fg-dim md:text-base">{tagline}</p>
          {description && (
            // Clamped rather than shown in full so cards in the same row stay
            // the same height; the full write-up lives behind the card's link.
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fg-muted">
              {description}
            </p>
          )}
        </div>

        {stack.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <Chip key={`${project.id}-${tech}`}>{tech}</Chip>
            ))}
          </ul>
        )}

        {extraLinks.length > 0 && (
          <div className="relative z-20 mt-1 flex flex-wrap gap-x-5 gap-y-2">
            {extraLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {link.label}
                <span aria-hidden="true">&#8599;</span>
              </a>
            ))}
          </div>
        )}
      </div>

      {primaryLink && (
        <a
          href={primaryLink.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Open ${title} — ${primaryLink.label} (opens in new tab)`}
          className="absolute inset-0 z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        />
      )}
    </article>
  );
}
