"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import SplitText from "@/components/ui/SplitText";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      // Background zoom + blur reveal
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.2, filter: "blur(10px)" },
          { scale: 1, filter: "blur(0px)", duration: 2.5, ease: "power3.out" }
        );
      }

      // Subtitle fade in after name animation
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, delay: 1.8, ease: "power3.out" }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div ref={bgRef} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-[#0a0614] to-bg-primary" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 40%, rgba(124,58,237,0.25) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(0,217,255,0.15) 0%, transparent 50%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <SplitText
          text="Code by Intuition®"
          as="h1"
          className="text-5xl font-bold tracking-tighter text-white sm:text-6xl md:text-8xl lg:text-9xl"
          delay={0.5}
          y={120}
        />
        <p
          ref={subtitleRef}
          className="mt-6 text-base tracking-[0.1em] text-text-secondary uppercase sm:text-lg md:text-xl"
        >
          Exploring the intersection of creativity, AI, and modern interface design.
        </p>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent z-10" />
    </section>
  );
}
