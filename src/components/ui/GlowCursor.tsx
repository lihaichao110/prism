"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function GlowCursor() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const quickX = gsap.quickTo(glow, "x", { duration: 0.6, ease: "power3.out" });
    const quickY = gsap.quickTo(glow, "y", { duration: 0.6, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      quickX(e.clientX);
      quickY(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2"
      style={{
        width: 500,
        height: 500,
        background:
          "radial-gradient(circle, rgba(124,58,237,0.12) 0%, rgba(0,217,255,0.06) 40%, transparent 70%)",
        filter: "blur(60px)",
      }}
    />
  );
}
