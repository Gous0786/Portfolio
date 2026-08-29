import { SmoothScroll } from "@/components/shell/SmoothScroll";
import { ScrollProgress } from "@/components/shell/ScrollProgress";
import { Nav } from "@/components/shell/Nav";
import { Footer } from "@/components/shell/Footer";
import { Marquee } from "@/components/ui/Marquee";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { content } from "@/data/content";

/**
 * The entire site is one scrolling page. Section order is the narrative:
 * who → how I think → where I've worked → what that earned → what I know →
 * what I built → talk to me. Marquee strips give the heavier sections room
 * to breathe.
 */
export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <Nav />

      <main id="main">
        <Hero />
        <Marquee items={content.marquee} />
        <About />
        <Experience />
        <Achievements />
        <Marquee items={content.marquee} reverse />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </SmoothScroll>
  );
}
