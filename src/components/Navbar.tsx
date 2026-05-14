"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

const links = [
  { label: "CodeVortex", href: "https://intra.lihaichao.cn/login" },
  { label: "Blog", href: "https://blog.lihaichao.cn" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!navRef.current) return;

      // Entrance: slide down from above
      gsap.fromTo(
        navRef.current,
        { y: "-100%" },
        { y: "0%", duration: 1.2, ease: "power3.out", delay: 0.3 }
      );

      // Scroll: background becomes glass after passing hero
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.body,
              start: "100px top",
              end: "400px top",
              scrub: true,
            },
          }
        );
      }
    },
    { scope: navRef }
  );

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 h-16 md:h-20"
    >
      {/* Glass background layer */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-0 glass border-b border-white/[0.06]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <a href="/" className="text-lg font-bold tracking-tight text-white md:text-xl">
          PRISM
        </a>

        {/* Links */}
        <div className="flex items-center gap-6 md:gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative text-sm tracking-wide text-text-secondary transition-colors duration-300 hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent-purple transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
