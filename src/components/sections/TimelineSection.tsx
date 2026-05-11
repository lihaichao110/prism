"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "@/lib/gsap";

const timeline = [
  {
    year: "2021",
    title: "Started the Journey",
    desc: "Began exploring creative development and motion design",
  },
  {
    year: "2022",
    title: "First Major Project",
    desc: "Delivered an award-winning interactive experience",
  },
  {
    year: "2023",
    title: "Freelance & Growth",
    desc: "Collaborated with global brands on digital products",
  },
  {
    year: "2024",
    title: "Technical Depth",
    desc: "Mastered WebGL, GSAP, and advanced animation systems",
  },
  {
    year: "2025",
    title: "Building the Future",
    desc: "Creating the next generation of web experiences",
  },
];

export default function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const items = sectionRef.current.querySelectorAll(".timeline-item");

      // Animate each item in
      items.forEach((item, i) => {
        gsap.fromTo(
          item,
          { x: i % 2 === 0 ? -60 : 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Progress line animation
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top center",
              end: "bottom center",
              scrub: true,
            },
          }
        );
      }

      return () => {
        ScrollTrigger.getAll()
          .filter((st) => st.vars.trigger === sectionRef.current)
          .forEach((st) => st.kill());
      };
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative w-full py-32 px-6">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm tracking-[0.3em] text-text-secondary uppercase mb-16">
          Journey
        </p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-px" />
          <div
            ref={progressRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-purple to-accent-blue md:-translate-x-px"
          />

          <div className="space-y-16">
            {timeline.map((item, i) => (
              <div
                key={i}
                className={`timeline-item relative flex items-start gap-8 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="flex-1 md:text-right md:px-12">
                  <span className="text-4xl md:text-6xl font-bold text-white/10">
                    {item.year}
                  </span>
                </div>

                <div className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/20 bg-bg-primary">
                  <div className="h-2 w-2 rounded-full bg-accent-purple" />
                </div>

                <div className="flex-1 md:px-12">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
