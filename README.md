# Portfolio

Single-page interactive portfolio. Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Framer Motion · Lenis.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## The one file you edit

All copy lives in **`src/data/content.ts`**, typed by `src/lib/types.ts`. No component contains hardcoded text.

```text
profile       name, headline (one string per hero line), role, location, status, email, resumeUrl
              socials (contact links) + codingProfiles (LeetCode/Codeforces, shown under Skills)
about         statement (the big About heading), paragraphs, stats
experience    company, role, start/end, points, stack   → the timeline accordion
              + optional logo (programme mark) and highlight (headline artefact link)
achievements  title, event, detail, year, image         → the photo cards
skills        grouped lists                             → the skills matrix
projects      index, title, tagline, description, year, stack, cover, links, featured
marquee       the words in the scrolling dividers
```

Section order lives in `src/app/page.tsx`; the eyebrow numbers (`01 / ABOUT` …) are literals inside each section component, so reordering means renumbering them.

## Design tokens

Every colour, font and spacing rule is a CSS custom property at the top of **`src/app/globals.css`**, bridged into Tailwind via `@theme inline`. To re-skin the whole site, change the tokens — nothing else.

- `:root` holds the dark scheme, `[data-theme="light"]` holds the cream/ink scheme.
- The nav's theme toggle flips `data-theme` on `<html>` and persists to `localStorage`.
- Custom utilities: `container-x`, `label`, `display-xl|lg|md`, `grid-backdrop`, `rule`.

## Project cards & ASCII art

Each card renders its cover image as ASCII art and cross-fades to the real image on hover (and on keyboard focus).

- `src/lib/ascii.ts` — the transcoder. Draws the cover to an offscreen canvas, samples luminance per character cell, maps it onto a ramp. Tune `ASCII_RAMP`, column count and contrast here.
- `src/components/projects/AsciiImage.tsx` — lazily transcodes once the card nears the viewport, and sizes the glyph grid to the container with a `ResizeObserver`.
- `src/components/projects/ProjectCard.tsx` — the hover choreography.

**Cover images:** drop real ones into `public/projects/` and point `cover` at them. Images with big high-contrast masses transcode well; busy, low-contrast photos turn to mush. The four SVGs in `public/projects/` are generated stand-ins tuned for the transcoder — swap them for real screenshots when you have them.

Set `featured: true` on a project to make its card span the full grid width.

## Photographs

Achievement photos live in `public/achievements/` and are declared with explicit `width`/`height` (next/image needs them for string paths) plus an `objectPosition`. The sources are mixed portrait and landscape and the subjects are off-centre, so the cards crop to a uniform ratio and lean on `objectPosition` to keep faces in frame — check that value when you swap a photo. Like the project covers and the GSoC mark, they render greyscale and colourise on hover.

## Structure

```text
src/
  app/          layout (fonts, metadata), globals.css (tokens), page.tsx (section order)
  data/         content.ts  ← your resume goes here
  lib/          types.ts, ascii.ts, utils.ts
  components/
    ui/         Section, Reveal, Marquee, Chip — shared primitives
    shell/      Nav, Footer, ScrollProgress, SmoothScroll, ThemeToggle
    sections/   Hero, About, Experience, Achievements, Skills, Projects, Contact
    projects/   ProjectCard, AsciiImage
```

`Section` owns vertical rhythm and the eyebrow/title header, so spacing never drifts between sections. `Reveal` / `RevealGroup` own the scroll-entrance motion signature. Both respect `prefers-reduced-motion`.
