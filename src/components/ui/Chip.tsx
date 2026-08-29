import { cn } from "@/lib/utils";

type ChipProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Bordered mono tag for a single tech-stack entry. One implementation shared
 * by every list of "what was used here" — Experience rows and project cards
 * were each hand-rolling a slightly different size before this existed.
 */
export function Chip({ children, className }: ChipProps) {
  return (
    <li
      className={cn(
        "border border-line px-2 py-1 font-mono text-xs uppercase tracking-[0.1em] text-fg-muted",
        className,
      )}
    >
      {children}
    </li>
  );
}
