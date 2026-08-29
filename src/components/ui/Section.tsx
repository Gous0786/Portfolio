import { cn } from "@/lib/utils";

type SectionProps = {
  /** Scroll-spy + anchor target. Must match the nav's href. */
  id: string;
  /** Mono eyebrow, e.g. "02 / EXPERIENCE". */
  eyebrow?: string;
  /** Large section heading. */
  title?: string;
  /** Optional line under the title. */
  intro?: string;
  children: React.ReactNode;
  className?: string;
  /** Drops the default vertical rhythm (hero opts out). */
  bare?: boolean;
};

/**
 * The one wrapper every section uses. Owns vertical rhythm, the anchor id and
 * the shared eyebrow/title header so spacing never drifts between sections.
 */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
  bare = false,
}: SectionProps) {
  return (
    <section
      id={id}
      data-section={id}
      className={cn(
        "relative scroll-mt-24",
        !bare && "py-24 md:py-36",
        className,
      )}
    >
      <div className="container-x">
        {(eyebrow || title) && (
          <header className="mb-12 md:mb-20">
            {eyebrow && (
              <div className="flex items-center gap-4">
                <span className="label">{eyebrow}</span>
                <span className="rule flex-1" />
              </div>
            )}
            {title && (
              <h2 className="display-lg mt-6 max-w-4xl text-fg text-balance">
                {title}
              </h2>
            )}
            {intro && (
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-dim md:text-lg">
                {intro}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
