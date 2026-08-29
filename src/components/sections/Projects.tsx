import { Section } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";
import { ProjectCard } from "@/components/projects/ProjectCard";

/**
 * Server component — the only client boundaries live inside `RevealGroup`
 * and `ProjectCard`, which are already wired up as "use client". Mirrors
 * the pattern used by `About`.
 *
 * Grid choice: cards are already bordered tiles (`border border-line` on
 * `ProjectCard` itself), so a `gap-px bg-line` hairline-gutter trick would
 * double up on the border look. A plain generous `gap-8` reads as more
 * deliberate here — each tile stays a distinct object on the page instead
 * of fusing into one grid of rules.
 */
export function Projects() {
  const { projects } = content;
  const total = projects.length;

  return (
    <Section
      id="work"
      eyebrow="05 / SELECTED WORK"
      title="Things I've built"
      intro="A working set of what I've shipped — systems, tools, and interfaces. Every card renders as ASCII until you get close."
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4 md:mb-12">
        <span className="label">{String(total).padStart(2, "0")} Projects</span>
        <span className="label">Hover to reveal / Click to open</span>
      </div>

      <RevealGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <RevealItem
            key={project.id}
            className={cn(project.featured && "md:col-span-2")}
          >
            <ProjectCard project={project} className="h-full" />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
