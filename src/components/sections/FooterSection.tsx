"use client";

import MagneticButton from "@/components/ui/MagneticButton";

export default function FooterSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center py-32">
      <div className="w-full max-w-5xl px-6 text-center">
        <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Let&apos;s Build
          <br />
          Something{" "}
          <span className="text-gradient">Extraordinary.</span>
        </h2>

        <p className="mx-auto mt-8 max-w-md text-base text-text-secondary leading-relaxed">
          Open for collaborations, freelance projects, and creative experiments.
        </p>

        {/* <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href="https://github.com">Github</MagneticButton>
          <MagneticButton href="https://behance.net">Behance</MagneticButton>
          <MagneticButton href="https://dribbble.com">Dribbble</MagneticButton>
          <MagneticButton href="mailto:hello@example.com">Email</MagneticButton>
        </div> */}
      </div>

      <div className="w-full max-w-5xl px-6 text-center">
        <p className="text-xs tracking-widest text-text-secondary/50 uppercase">
          © 2026 LiHaiChao. All rights reserved.
        </p>
      </div>
    </section>
  );
}
