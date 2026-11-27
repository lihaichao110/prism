import { projectLinks } from "@/lib/projectLinks";

export default function FooterSection() {
  return (
    <footer aria-labelledby="footer-title" className="border-t border-workshop-line bg-bg-secondary bg-[radial-gradient(ellipse_at_12%_0%,#392414_0%,transparent_65%)]">
      <div className="section-shell pt-[clamp(3.75rem,7vw,7.25rem)]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="footer-title" className="workshop-title max-w-4xl">
              Let&apos;s build something <em className="text-amber-hover">extraordinary.</em>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-text-secondary">
              Open for collaborations, freelance projects, and creative experiments.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 md:flex-col md:items-end">
            <a href={projectLinks.blog} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 rounded-lg bg-amber px-4 font-serif text-lg text-workshop-ink transition-colors hover:bg-amber-hover focus-visible:bg-amber-hover">
              Visit the blog <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="#top" className="nav-link gap-2 text-sm text-text-secondary">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>

        <p className="mt-10 border-t border-workshop-line py-6 text-sm text-text-secondary md:mt-14">
          © 2026 LiHaiChao. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
