"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

export default function ClimaxSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !textRef.current) return;

      // Scale up the text on scroll
      gsap.fromTo(
        textRef.current,
        { scale: 0.8, opacity: 0.3 },
        {
          scale: 1,
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "center center",
            scrub: 1,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
    >
      {/* Animated starfield background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-bg-primary" />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: `
              radial-gradient(2px 2px at 20% 30%, rgba(124,58,237,0.8), transparent),
              radial-gradient(2px 2px at 40% 70%, rgba(0,217,255,0.6), transparent),
              radial-gradient(1px 1px at 50% 50%, rgba(255,255,255,0.4), transparent),
              radial-gradient(2px 2px at 80% 20%, rgba(124,58,237,0.5), transparent),
              radial-gradient(1px 1px at 90% 80%, rgba(0,217,255,0.4), transparent),
              radial-gradient(2px 2px at 10% 90%, rgba(255,255,255,0.3), transparent)
            `,
            backgroundSize: "200% 200%",
          }}
        />
        <div
          className="absolute inset-0 animate-pulse opacity-30"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(124,58,237,0.2) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Mask text */}
      <div ref={textRef} className="relative z-10 text-center px-4">
        <h2
          className="text-6xl font-black leading-[0.9] tracking-tighter sm:text-8xl md:text-9xl lg:text-[12rem]"
          style={{
            background:
              "linear-gradient(180deg, #7C3AED 0%, #00D9FF 50%, #FFFFFF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          CREATE
          <br />
          THE
          <br />
          FUTURE
        </h2>
      </div>
    </section>
  );
}
