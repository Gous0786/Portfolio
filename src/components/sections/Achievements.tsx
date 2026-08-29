import { Section } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { content } from "@/data/content";
import { AchievementCard } from "./AchievementCard";

/**
 * Photo-led recognitions grid — three peer cards, none featured. Stays a
 * server component: the hover/focus colour reveal that needs `motion.*`
 * lives in `AchievementCard` instead of here (see that file's comment).
 */
export function Achievements() {
  const { achievements } = content;

  return (
    <Section
      id="achievements"
      eyebrow="03 / ACHIEVEMENTS"
      title="Wins along the way"
    >
      <RevealGroup className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((achievement) => (
          <RevealItem key={achievement.id}>
            <AchievementCard achievement={achievement} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
