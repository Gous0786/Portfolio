"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { asciiFallback, imageToAscii, loadImage } from "@/lib/ascii";

export type AsciiImageProps = {
  /** Path under /public to transcode. */
  src: string;
  /** Visually-hidden label for assistive tech — the `<pre>` itself is aria-hidden. */
  alt?: string;
  /** Character-grid width. Default 72. */
  cols?: number;
  className?: string;
  /** Hand-authored ASCII to render verbatim instead of transcoding `src`. */
  override?: string;
  /** Shifts the glyph colour toward `text-ascii-hot`, e.g. while a parent card is hovered. */
  active?: boolean;
};

/** Advance-width ratio (em) of a typical monospace glyph — used to size the grid to its container. */
const GLYPH_ADVANCE = 0.6;

/**
 * Renders one image as live ASCII art. Starts as deterministic seeded
 * "static" (`asciiFallback`) so there's never an empty box or a layout
 * shift, then swaps in the real transcode once the element nears the
 * viewport and the source image has decoded — unless `override` is set, in
 * which case that hand-authored string is used verbatim and no decode work
 * happens at all.
 */
export function AsciiImage({
  src,
  alt,
  cols = 72,
  className,
  override,
  active = false,
}: AsciiImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Deterministic placeholder — identical on server and client, so there's
  // never an empty box or a hydration mismatch while the real art loads.
  const fallback = useMemo(() => asciiFallback(src, cols), [src, cols]);
  const [decoded, setDecoded] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const [fontSize, setFontSize] = useState(0);
  const art = override ?? decoded ?? fallback;

  // Defer decode work until the tile is close to the viewport, so a page of
  // many cards doesn't transcode everything on mount.
  useEffect(() => {
    if (override) return; // nothing to observe — no decode is ever going to happen
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [override]);

  // Transcode once visible. `override` short-circuits this entirely (no
  // decode work happens); any load/decode failure just leaves `decoded`
  // unset, which falls back to the deterministic static above.
  useEffect(() => {
    if (override || !inView) return;

    let cancelled = false;
    loadImage(src)
      .then((img) => {
        if (cancelled) return;
        const ascii = imageToAscii(img, { cols });
        if (!cancelled && ascii) setDecoded(ascii);
      })
      .catch(() => {
        if (!cancelled) setDecoded(null);
      });

    return () => {
      cancelled = true;
    };
  }, [src, cols, inView, override]);

  // Keep the glyph grid exactly filling the container's measured width.
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;

    const resize = () => {
      const width = node.getBoundingClientRect().width;
      if (width > 0) setFontSize(width / cols / GLYPH_ADVANCE);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    return () => observer.disconnect();
  }, [cols]);

  return (
    <div ref={containerRef} className={cn("relative h-full w-full overflow-hidden", className)}>
      <pre
        aria-hidden="true"
        className={cn(
          "m-0 block whitespace-pre font-mono leading-[1] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          active ? "text-ascii-hot" : "text-ascii",
        )}
        style={fontSize ? { fontSize, lineHeight: 1 } : undefined}
      >
        {art}
      </pre>
      {alt && <span className="sr-only">{alt}</span>}
    </div>
  );
}
