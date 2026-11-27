"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Keep document navigation native when the visitor asks to reduce motion.
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        // The root stays viewport-height. Observe the body as the 3D guide adds scroll distance.
        content: document.body,
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 2,
      });

      function stopWheelInertia() {
        if (lenis.isScrolling !== "smooth") return;
        lenis.stop();
        lenis.start();
      }

      function onFragmentClick(event: MouseEvent) {
        if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
          stopWheelInertia();
        }
      }

      // Lenis scrolls the real window, so ScrollTrigger can read its native position.
      lenis.on("scroll", ScrollTrigger.update);
      // Let the browser complete fragment navigation without an in-flight wheel animation.
      window.addEventListener("click", onFragmentClick, true);
      window.addEventListener("popstate", stopWheelInertia);

      const tickerFn = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();

      return () => {
        window.removeEventListener("click", onFragmentClick, true);
        window.removeEventListener("popstate", stopWheelInertia);
        gsap.ticker.remove(tickerFn);
        lenis.destroy();
        ScrollTrigger.refresh();
      };
    });

    return () => motion.revert();
  }, []);

  return <>{children}</>;
}
