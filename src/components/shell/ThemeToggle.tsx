"use client";

import { useEffect, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "portfolio-theme";

type Theme = "dark" | "light";
type Listener = () => void;

function readStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function writeStoredTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage unavailable (private mode, disabled cookies, etc). Ignore.
  }
}

function applyTheme(theme: Theme): void {
  if (theme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

/**
 * Minimal client-only store shared by every `ThemeToggle` instance, read via
 * `useSyncExternalStore`. This is the hydration-safe way to surface a
 * browser-only value (localStorage) without a `setState`-in-effect: React
 * renders `getServerSnapshot` ("dark", matching the default `:root` scheme)
 * on the server and on first client paint, then reconciles to the real
 * persisted value right after hydration.
 */
let currentTheme: Theme = "dark";
let initialized = false;
const listeners = new Set<Listener>();

function getSnapshot(): Theme {
  if (!initialized) {
    currentTheme = readStoredTheme() ?? "dark";
    initialized = true;
  }
  return currentTheme;
}

function getServerSnapshot(): Theme {
  return "dark";
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setTheme(next: Theme): void {
  currentTheme = next;
  initialized = true;
  writeStoredTheme(next);
  listeners.forEach((listener) => listener());
}

function toggleTheme(): void {
  setTheme(currentTheme === "dark" ? "light" : "dark");
}

type ThemeToggleProps = {
  className?: string;
};

/**
 * Flips `[data-theme="light"]` on `<html>`, persisted in localStorage. Reads
 * the stored preference through `useSyncExternalStore` so first paint always
 * matches the server ("[ DARK ]") and the real value takes over the instant
 * React reconciles after hydration — no manual "mounted" flag needed.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isLight = theme === "light";

  // Keep the `<html>` attribute in sync with whatever theme React resolved
  // to (including the post-hydration correction from storage). This updates
  // an external system from React state, which is exactly what effects are
  // for — unlike calling setState inside one.
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isLight}
      aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
      className={cn(
        "label border border-line px-3 py-1.5 text-fg-dim transition-colors hover:text-fg hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
        className,
      )}
    >
      {isLight ? "[ LIGHT ]" : "[ DARK ]"}
    </button>
  );
}
