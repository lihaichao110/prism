"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import GlassCard from "@/components/ui/GlassCard";

const projects = [
  {
    title: "Project Alpha",
    desc: "Immersive e-commerce experience with 3D product visualization",
    tag: "Web Design",
  },
  {
    title: "Project Beta",
    desc: "Real-time data dashboard for enterprise analytics",
    tag: "Dashboard",
  },
  {
    title: "Project Gamma",
    desc: "Award-winning portfolio site with WebGL effects",
    tag: "Creative",
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const cards = sectionRef.current.querySelectorAll(".project-card");

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative w-full py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm tracking-[0.3em] text-text-secondary uppercase mb-12">
          Selected Works
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <GlassCard
              key={i}
              className="project-card group cursor-pointer overflow-hidden p-0"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/10 to-accent-blue/10 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-center justify-center text-text-secondary">
                  <span className="text-xs tracking-widest uppercase">[Project Image]</span>
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs text-accent-purple font-medium tracking-wider uppercase">
                  {project.tag}
                </span>
                <h3 className="mt-2 text-xl font-bold text-white transition-colors group-hover:text-accent-purple">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
