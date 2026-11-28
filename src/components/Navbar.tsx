"use client";

import { useEffect, useRef, useState } from "react";
import { projectLinks } from "@/lib/projectLinks";

const sections = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
] as const;

const externalLinks = [
  { label: "泰智汇", href: projectLinks.tazhive },
  { label: "CodeVortex", href: projectLinks.codeVortex },
  { label: "Blog", href: projectLinks.blog },
];

export default function Navbar() {
  const barRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState<string | undefined>("top");

  useEffect(() => {
    const elements = ["top", ...sections.map(({ id }) => id)]
      .map((id) => document.getElementById(id));
    let frame = 0;

    function updateCurrentSection() {
      frame = 0;
      // Use the same line for manual scrolling and links aligned below the fixed bar.
      const readingLine = (barRef.current?.offsetHeight ?? 0) + 12;
      const visibleSection = elements.find((element) => {
        if (!element) return false;
        const { top, bottom } = element.getBoundingClientRect();
        return top <= readingLine && bottom > readingLine;
      });
      setCurrentSection(visibleSection?.id);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateCurrentSection);
    }

    function alignFragment(event?: Event) {
      const id = window.location.hash.slice(1);
      const target = elements.find((element) => element?.id === id);
      const offset = id === "top" ? 0 : (barRef.current?.offsetHeight ?? 0);
      // History may restore a pixel position saved before the 3D guide changed the page height.
      if (target && Math.abs(target.getBoundingClientRect().top - offset) > 1) {
        target.scrollIntoView({ block: "start" });
      }
      if (target && (event?.type === "hashchange" || document.activeElement === document.body)) {
        target.focus({ preventScroll: true });
      }
      scheduleUpdate();
    }

    updateCurrentSection();
    if (document.readyState === "complete") alignFragment();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", alignFragment);
    window.addEventListener("pageshow", alignFragment);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", alignFragment);
      window.removeEventListener("pageshow", alignFragment);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setMobileMenuOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    }

    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileMenuOpen]);

  function sectionLink({ id, label }: (typeof sections)[number]) {
    return (
      <a
        key={id}
        href={`#${id}`}
        className="nav-link"
        aria-current={currentSection === id ? "location" : undefined}
        onClick={() => setMobileMenuOpen(false)}
      >
        {label}
      </a>
    );
  }

  function externalLink({ label, href }: (typeof externalLinks)[number], mobile = false) {
    return (
      <a
        key={href}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="nav-link"
        onClick={mobile ? () => {
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        } : undefined}
      >
        {label}
      </a>
    );
  }

  const solid = mobileMenuOpen || currentSection !== "top";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 font-serif ${solid ? "border-b border-workshop-line bg-bg-secondary" : "bg-linear-to-b from-black/65 to-transparent"}`}>
      <nav aria-label="Main navigation">
        <div ref={barRef} className="section-shell flex h-(--site-header-height) items-center gap-5 lg:gap-8">
          <a
            href="#top"
            className="inline-flex min-h-11 shrink-0 items-center rounded-sm text-xl font-semibold tracking-[0.25em] hover:text-amber-hover md:text-2xl"
            onClick={() => setMobileMenuOpen(false)}
          >
            PRISM
          </a>
          <span className="hidden h-px flex-1 bg-text-primary/30 lg:block" aria-hidden="true" />

          <div className="hidden items-center gap-6 lg:flex">
            {sections.map(sectionLink)}
          </div>
          <div className="hidden items-center gap-6 border-l border-workshop-line pl-8 lg:flex">
            {externalLinks.map((link) => externalLink(link))}
          </div>

          <div className="ml-auto flex items-center gap-4 lg:hidden">
            {sectionLink(sections[0])}
            <button
              ref={menuButtonRef}
              type="button"
              className="relative grid size-11 shrink-0 place-items-center rounded-sm"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span className={`col-start-1 row-start-1 h-px w-5 bg-current transition-transform ${mobileMenuOpen ? "rotate-45" : "-translate-y-0.75"}`} aria-hidden="true" />
              <span className={`col-start-1 row-start-1 h-px w-5 bg-current transition-transform ${mobileMenuOpen ? "-rotate-45" : "translate-y-0.75"}`} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!mobileMenuOpen} className="max-h-[calc(100dvh-var(--site-header-height))] overflow-y-auto border-t border-workshop-line lg:hidden">
          <div className="section-shell py-2">
            {sections.slice(1).map((section) => <div key={section.id}>{sectionLink(section)}</div>)}
            <div className="mt-1 border-t border-workshop-line pt-1">
              {externalLinks.map((link) => <div key={link.href}>{externalLink(link, true)}</div>)}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
