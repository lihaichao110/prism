"use client";

import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export default function GlassCard({
  children,
  className,
  glowColor = "#7C3AED",
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-2xl p-6 transition-shadow duration-500 hover:shadow-[0_0_40px_-10px_rgba(124,58,237,0.3)]",
        className
      )}
      style={
        {
          ["--glow-color" as string]: glowColor,
        } as React.CSSProperties
      }
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor}15, transparent 40%)`,
        }}
      />
      {children}
    </div>
  );
}
