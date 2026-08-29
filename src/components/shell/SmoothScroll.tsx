"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import type { ScrollToOptions as LenisScrollToOptions } from "lenis";

export type ScrollTarget = string | number | HTMLElement;

type LenisContextValue = {
  /** The live Lenis instance, or `null` when smooth scroll is unavailable
   *  (reduced motion, not yet mounted, or outside `SmoothScroll`). */
  lenis: Lenis | null;
  /** Scrolls to a target, preferring Lenis and degrading to native
   *  `scrollIntoView`/`window.scrollTo` when Lenis is absent. */
  scrollTo: (target: ScrollTarget, options?: LenisScrollToOptions) => void;
};

const LenisContext = createContext<LenisContextValue | null>(null);

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Native fallback used when Lenis isn't running. Mirrors Lenis's own target
 *  resolution: a leading `#` looks up an id, anything else is a raw selector. */
function fallbackScrollTo(target: ScrollTarget): void {
  if (typeof window === "undefined") return;
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
    return;
  }

  const el =
    target instanceof HTMLElement
      ? target
      : target.startsWith("#")
        ? document.getElementById(target.slice(1))
        : document.querySelector(target);

  if (el instanceof HTMLElement) {
    el.scrollIntoView({ behavior, block: "start" });
  } else {
    // Matches Lenis's own "#top with no element" convention.
    window.scrollTo({ top: 0, behavior });
  }
}

const fallbackContextValue: LenisContextValue = {
  lenis: null,
  scrollTo: fallbackScrollTo,
};

/**
 * Reads the shared Lenis instance. Safe to call outside `SmoothScroll` (e.g.
 * in tests or isolated stories) — it then returns the native-scroll fallback.
 */
export function useLenis(): LenisContextValue {
  const ctx = useContext(LenisContext);
  return ctx ?? fallbackContextValue;
}

/**
 * Boots Lenis smooth-scroll for the whole app via a self-driven rAF loop, and
 * shares the instance through context so any client component can trigger a
 * smooth `scrollTo`. Also upgrades every same-page `href="#id"` anchor click
 * to a smooth scroll. Bails out entirely under `prefers-reduced-motion`.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const instance = new Lenis({ lerp: 0.1 });
    lenisRef.current = instance;
    setLenis(instance);

    let rafId = requestAnimationFrame(function raf(time: number) {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(rafId);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback(
    (target: ScrollTarget, options?: LenisScrollToOptions) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, options);
        return;
      }
      fallbackScrollTo(target);
    },
    [],
  );

  // Site-wide: clicking any `<a href="#id">` scrolls smoothly instead of
  // jumping. Components that already call `scrollTo` themselves (e.g. Nav)
  // call `event.preventDefault()` first, which this handler respects.
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>("a[href^='#']");
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      if (hash !== "#top" && !document.getElementById(hash.slice(1))) return;

      event.preventDefault();
      scrollTo(hash);
      window.history.pushState(null, "", hash);
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [scrollTo]);

  return (
    <LenisContext.Provider value={{ lenis, scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}
