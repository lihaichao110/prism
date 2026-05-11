"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import SplitType from "split-type";

interface SplitTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  duration?: number;
  stagger?: number;
  y?: number;
  trigger?: boolean;
}

export default function SplitText({
  text,
  className = "",
  as: Tag = "h1",
  delay = 0,
  duration = 1.2,
  stagger = 0.03,
  y = 120,
  trigger = false,
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const split = new SplitType(containerRef.current, { types: "chars" });

      const tween = gsap.from(split.chars, {
        y,
        opacity: 0,
        duration,
        stagger,
        delay,
        ease: "power4.out",
        scrollTrigger: trigger
          ? {
              trigger: containerRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            }
          : undefined,
      });

      return () => {
        tween.kill();
        split.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="overflow-hidden">
      <Tag className={className}>{text}</Tag>
    </div>
  );
}
