/**
 * Content contract for the whole site.
 * Every section renders purely from `src/data/content.ts` — no copy lives in
 * components. To update the portfolio, edit the data file, not the JSX.
 */

export type Social = {
  label: string;
  href: string;
  /** Shown in the footer's mono column. Keep it short. */
  handle?: string;
};

export type Profile = {
  name: string;
  /** Rendered as the giant hero headline. Line breaks are explicit. */
  headline: string[];
  /** One-line role descriptor, e.g. "Backend Engineer". */
  role: string;
  location: string;
  /** Availability pill in the nav, e.g. "OPEN FOR WORK". */
  status: string;
  email: string;
  resumeUrl?: string;
  socials: Social[];
  /** Competitive-programming profiles. Kept apart from `socials` because they
   *  belong next to the skills, not next to the contact links. */
  codingProfiles: Social[];
};

export type About = {
  /** Short mission statement, rendered large. */
  statement: string;
  /** Supporting paragraphs, rendered smaller in a two-column stack. */
  paragraphs: string[];
  /** Quick numeric facts, e.g. { value: "3+", label: "Years shipping" }. */
  stats: { value: string; label: string }[];
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  /** e.g. "2024" */
  start: string;
  /** e.g. "Present" */
  end: string;
  location?: string;
  /** Achievement bullets. Lead with the outcome. */
  points: string[];
  /** Tech touched in this role. */
  stack: string[];
  href?: string;
  /** Programme/org mark shown beside the role. Rendered monochrome and
   *  colourised on hover, so it doesn't break the palette at rest. */
  logo?: {
    src: string;
    alt: string;
    /** Intrinsic size, used to reserve space and keep the aspect ratio. */
    width: number;
    height: number;
  };
  /** A single headline artefact for the role — a final report, a write-up. */
  highlight?: { label: string; href: string };
};

export type Achievement = {
  id: string;
  /** The award itself, e.g. "Winner". */
  title: string;
  /** The event it was won at. */
  event: string;
  /** What it was for. */
  detail: string;
  year: string;
  href?: string;
  /** Photo from the event. Rendered greyscale and colourised on hover, the
   *  same gesture the project covers and the GSoC mark use. Sources are mixed
   *  portrait/landscape, so the card must crop to a fixed ratio. */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** CSS `object-position` for the crop. Sources are mixed orientation, so
     *  the subject is not always at the centre of the frame. */
    objectPosition?: string;
  };
};

export type SkillGroup = {
  id: string;
  title: string;
  /** Rendered as a mono list; order is meaningful (strongest first). */
  items: string[];
};

export type Project = {
  id: string;
  /** Two-digit index shown on the card, e.g. "01". */
  index: string;
  title: string;
  /** One-line pitch on the card face. */
  tagline: string;
  /** Longer copy revealed on the expanded card. */
  description: string;
  year: string;
  stack: string[];
  /** Path under /public, e.g. "/projects/raft.png". The card renders an ASCII
   *  transcode of this image and cross-fades to the real thing on hover. */
  cover: string;
  /** Optional hand-authored ASCII used instead of the generated transcode. */
  asciiOverride?: string;
  links?: { label: string; href: string }[];
  /** Pulls the card to full width in the grid. */
  featured?: boolean;
};

export type SiteContent = {
  profile: Profile;
  about: About;
  experience: Experience[];
  skills: SkillGroup[];
  projects: Project[];
  achievements: Achievement[];
  /** Words cycled through the marquee between sections. */
  marquee: string[];
};
