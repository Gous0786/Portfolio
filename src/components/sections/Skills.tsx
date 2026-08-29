"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealGroup, revealItemVariants } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { content } from "@/data/content";
import type { SkillGroup, Social } from "@/lib/types";

type SkillPanelProps = {
  group: SkillGroup;
};

function SkillPanel({ group }: SkillPanelProps) {
  return (
    <motion.div
      variants={revealItemVariants}
      className="border border-line p-6 transition-colors duration-300 hover:border-line-strong hover:bg-surface"
    >
      <span className="label">{group.title}</span>
      <div className="rule my-4" />
      <ul className="flex flex-col gap-3">
        {group.items.map((item, i) => (
          <li
            key={`${group.id}-${item}`}
            className="group flex items-baseline gap-3 font-mono text-sm"
          >
            <span className="text-fg-muted transition-colors duration-300 group-hover:text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-fg-dim transition-colors duration-300 group-hover:text-fg">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

type CodingProfileLinkProps = {
  profile: Social;
};

/** One external link in the coding-profiles footnote. Arrow gesture matches
 *  the one already used in `Contact` and `Experience`, so every "opens
 *  elsewhere" affordance on the site moves the same way. */
function CodingProfileLink({ profile }: CodingProfileLinkProps) {
  return (
    <a
      href={profile.href}
      target="_blank"
      rel="noreferrer noopener"
      className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-fg-dim transition-colors duration-300 hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span>{profile.label}</span>
      {profile.handle && <span className="text-fg-muted">{profile.handle}</span>}
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        &#8599;
      </span>
    </a>
  );
}

/**
 * Skills matrix — client component so the marquee flourish and per-item
 * hover states can respect prefers-reduced-motion at runtime.
 */
export function Skills() {
  const { skills, profile } = content;
  const { codingProfiles } = profile;
  const allSkills = skills.flatMap((group) => group.items);

  return (
    <Section id="skills" eyebrow="04 / SKILLS" title="The toolkit">
      <Marquee items={allSkills} className="mb-12 md:mb-16" />

      <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <SkillPanel key={group.id} group={group} />
        ))}
      </RevealGroup>

      {codingProfiles.length > 0 && (
        // A footnote, not a third grid row: one hairline, one label, one
        // line of links — kept out of RevealGroup's stagger so it doesn't
        // read as another panel competing with the matrix above.
        <Reveal delay={0.1} className="mt-12 border-t border-line pt-8 md:mt-16">
          <span className="label">Coding profiles</span>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {codingProfiles.map((profile) => (
              <li key={profile.href}>
                <CodingProfileLink profile={profile} />
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  );
}
