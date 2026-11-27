import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TimelineSection from "@/components/sections/TimelineSection";
import FooterSection from "@/components/sections/FooterSection";

// Clear the previous section before parsing its anchor, and reset any restored scroll position.
const resetScrollOnReload = `
  if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
    if (location.hash) {
      history.replaceState(history.state, "", location.pathname + location.search);
    }

    const scrollHome = () => {
      if (!location.hash && window.scrollY !== 0) window.scrollTo(0, 0);
    };
    document.addEventListener("DOMContentLoaded", scrollHome, { once: true });
    window.addEventListener("pageshow", () => requestAnimationFrame(scrollHome), { once: true });
  }
`;

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: resetScrollOnReload }} />
      <main>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <TimelineSection />
      </main>
      <FooterSection />
    </>
  );
}
