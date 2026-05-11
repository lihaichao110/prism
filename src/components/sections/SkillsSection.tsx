"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "@/lib/gsap";
import GlassCard from "@/components/ui/GlassCard";

const skills = [
  { name: "React / Next.js", desc: "Building scalable frontend architectures" },
  { name: "TypeScript", desc: "Type-safe, maintainable codebases" },
  { name: "GSAP & Motion", desc: "Cinematic scroll-driven animations" },
  { name: "WebGL / Three.js", desc: "Immersive 3D web experiences" },
  { name: "UI / UX Design", desc: "Crafting intuitive visual systems" },
  { name: "Node.js", desc: "Full-stack application development" },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !trackRef.current) return;

      const track = trackRef.current;
      const scrollWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        ScrollTrigger.getAll()
          .filter((st) => st.vars.trigger === sectionRef.current)
          .forEach((st) => st.kill());
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden"
    >
      <div className="absolute top-12 left-6 z-10">
        <p className="text-sm tracking-[0.3em] text-text-secondary uppercase">
          Skills & Expertise
        </p>
      </div>

      <div
        ref={trackRef}
        className="flex h-full items-center gap-8 px-6 md:px-24 will-change-transform"
      >
        {skills.map((skill, i) => (
          <GlassCard
            key={i}
            className="group relative flex-shrink-0 w-[80vw] md:w-[400px] h-[50vh] md:h-[400px] flex flex-col justify-end noise-bg"
          >
            <div className="relative z-10">
              <span className="text-xs text-text-secondary tracking-widest uppercase">
                0{i + 1}
              </span>
              <h3 className="mt-2 text-2xl md:text-3xl font-bold text-white">
                {skill.name}
              </h3>
              <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                {skill.desc}
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
