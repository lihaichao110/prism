"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ScrollTrigger } from "@/lib/gsap";
import Poster from "@/assets/robot-guide/hero-poster.webp";
import MobilePoster from "@/assets/robot-guide/hero-poster-mobile.webp";
import Workshop from "@/assets/robot-guide/workshop-background.webp";
import Leaves from "@/assets/robot-guide/foreground-leaves.webp";
import type { WorkshopController } from "@/components/robot-guide/workshopScene";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const stage = stageRef.current!;
    const host = artRef.current!;
    const button = buttonRef.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};

    const configure = () => {
      stop();
      if (motion.matches) return;

      let disposed = false;
      let ready = false;
      let scene: WorkshopController | undefined;
      let scroll: ScrollTrigger | undefined;

      const activate = () => {
        // Avoid inserting scroll distance above a visitor who followed the Work link while loading.
        const top = section.getBoundingClientRect().top;
        if (!ready || scroll || top < -2 || top > window.innerHeight) return;

        section.dataset.interactive = "true";
        scroll = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => "+=" + (section.offsetHeight - stage.offsetHeight),
          invalidateOnRefresh: true,
          onUpdate: (self) => scene?.guide(self.progress),
          onRefresh: (self) => scene?.guide(self.progress),
        });
        scene?.guide(scroll.progress);
        ScrollTrigger.refresh();
      };

      const restorePoster = () => {
        const size = scroll ? section.offsetHeight - stage.offsetHeight : 0;
        const currentScroll = window.scrollY;
        scroll?.kill();
        scroll = undefined;
        delete section.dataset.interactive;
        delete section.dataset.guiding;
        delete section.dataset.overDesk;
        delete section.dataset.propsReady;
        button.disabled = true;
        button.setAttribute("aria-pressed", "false");
        // Keep the same content in view as the guide's extra scroll distance disappears.
        if (size && currentScroll > section.offsetTop) {
          window.scrollTo(0, Math.max(section.offsetTop, currentScroll - size));
          ScrollTrigger.refresh();
        }
      };

      // Give the HTML and its high-priority poster an initial paint before loading Three.js.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          void import("@/components/robot-guide/workshopScene")
            .then(({ createWorkshop }) => {
              if (disposed) return;
              scene = createWorkshop({
                host,
                stage,
                button,
                section,
                onReady: () => {
                  if (disposed) return;
                  ready = true;
                  // Let the browser place direct chapter links before adding height above them.
                  const hash = window.location.hash;
                  if (!hash || hash === "#top") activate();
                },
                onError: () => {
                  ready = false;
                  restorePoster();
                },
              });
            })
            .catch(() => {
              if (!disposed) restorePoster();
            });
        });
      });

      window.addEventListener("scroll", activate, { passive: true });
      stop = () => {
        disposed = true;
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", activate);
        scene?.dispose();
        restorePoster();
      };
    };

    configure();
    motion.addEventListener("change", configure);
    return () => {
      motion.removeEventListener("change", configure);
      stop();
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} tabIndex={-1} className={`${styles.hero} font-serif`} aria-labelledby="workshop-title">
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.art} data-workshop-art>
          <div className={styles.room} aria-hidden="true">
            <Image src={Workshop} alt="" fill sizes="100vw" className={styles.roomImage} />
          </div>
          <div ref={artRef} className={styles.viewport} aria-hidden="true" />
          <Image src={Leaves} alt="" loading="eager" sizes="(min-width: 768px) 22vw, 28vw" className={styles.leaves} />
        </div>
        <picture className={styles.poster}>
          <source media="(max-width: 767px)" srcSet={MobilePoster.src} />
          <Image src={Poster} alt="" fill sizes="100vw" fetchPriority="high" className={styles.posterImage} />
        </picture>
        <div className={styles.shade} aria-hidden="true" />

        <div className={styles.copy}>
          <h1 id="workshop-title" className={styles.title}>
            Made to <em>move.</em>
          </h1>
          <p className={styles.subtitle}>I build interactive experiences for the web.</p>
          <a className={styles.cta} href="#work">Explore my work</a>
        </div>

        <div className={styles.controls}>
          <button
            ref={buttonRef}
            className={styles.wake}
            type="button"
            aria-label="Wake the robot"
            aria-pressed="false"
            disabled
          >
            <span className={styles.wakeLabel} aria-hidden="true">Wake the robot</span>
          </button>
        </div>

        <span className={styles.scrollHint} aria-hidden="true">Scroll to explore</span>
      </div>
    </section>
  );
}
