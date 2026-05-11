"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !textRef.current) return;

      // Giant text scale + opacity reveal
      gsap.fromTo(
        textRef.current,
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "center center",
            scrub: 1,
          },
        }
      );

      // Parallax image
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div ref={textRef} className="text-center">
          <h2 className="text-5xl font-bold leading-[1.1] tracking-tighter text-white sm:text-7xl md:text-8xl lg:text-9xl">
            I BUILD
            <br />
            <span className="text-gradient">DIGITAL</span>
            <br />
            EXPERIENCES
          </h2>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-2 items-center">
          <div ref={imageRef} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 to-accent-blue/20" />
            <div className="absolute inset-0 flex items-center justify-center text-text-secondary">
              <span className="text-sm tracking-widest uppercase">[Your Image]</span>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-text-secondary">
              A passionate creator focused on crafting immersive digital experiences
              that blend cutting-edge technology with refined aesthetics.
            </p>
            <p className="text-lg leading-relaxed text-text-secondary">
              Every pixel is intentional. Every animation tells a story.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
