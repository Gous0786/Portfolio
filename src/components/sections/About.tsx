import { Section } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { content } from "@/data/content";
import { withEmphasis } from "@/lib/emphasis";

/**
 * Server component — the only client boundaries live inside RevealGroup,
 * which is imported already wired up as "use client".
 */
export function About() {
  const { role, location, status } = content.profile;
  const { paragraphs, stats } = content.about;

  return (
    <Section id="about" eyebrow="01 / ABOUT" title={content.about.statement}>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_2fr] md:gap-16">
        {/* Left: sticky mono aside */}
        <aside className="md:sticky md:top-28 md:self-start">
          <dl className="flex flex-col gap-5 font-mono text-xs uppercase tracking-[0.16em] text-fg-muted">
            <div className="flex flex-col gap-1">
              <dt className="text-fg-muted">Role</dt>
              <dd className="text-sm normal-case tracking-normal text-fg">{role}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-fg-muted">Location</dt>
              <dd className="text-sm normal-case tracking-normal text-fg">{location}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-fg-muted">Currently</dt>
              <dd className="text-sm normal-case tracking-normal text-ascii-hot">{status}</dd>
            </div>
          </dl>
        </aside>

        {/* Right: paragraphs */}
        <RevealGroup className="flex flex-col gap-6">
          {paragraphs.map((paragraph) => (
            <RevealItem
              as="p"
              key={paragraph}
              className="text-lg leading-relaxed text-fg-dim"
            >
              {withEmphasis(paragraph)}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      {/* Stats row */}
      <RevealGroup className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-24 md:flex md:flex-wrap md:gap-0">
        {stats.map((stat, i) => (
          <RevealItem
            key={stat.label}
            className={
              i === 0
                ? "flex flex-col gap-2 md:pr-10"
                : "flex flex-col gap-2 border-l border-line pl-6 md:px-10"
            }
          >
            <span className="display-md text-fg">{stat.value}</span>
            <span className="label">{stat.label}</span>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
