"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import Image from "next/image";
import GlassCard from "@/components/ui/GlassCard";
import DocsImage from '@/assets/images/docs.png'
import CodevortexImage from '@/assets/images/codevortex.png'

const projects = [
  {
    title: "CodeVortex",
    desc: "面向企业数字化运营的综合管理解决方案，用于实现业务流程、数据资源与系统权限的高效统一管理。",
    tag: "Web",
    image: CodevortexImage
  },
  {
    title: "Blog",
    desc: "Real-time data dashboard for enterprise analytics",
    tag: "Docs",
    image: DocsImage
  },
  {
    title: "Agent Flow",
    desc: "Award-winning portfolio site with WebGL effects",
    tag: "Agent",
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
              <div className="relative aspect-video overflow-hidden">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 flex flex-col items-center justify-center gap-3">
                    <span className="text-xs tracking-widest uppercase text-text-secondary">待上线</span>
                    <span className="text-[10px] tracking-widest uppercase text-text-secondary/50">{project.tag}</span>
                  </div>
                )}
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
