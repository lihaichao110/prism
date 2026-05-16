"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "@/lib/gsap";

const timeline = [
  {
    year: "2021",
    title: "腾讯科技（上海）有限公司",
    desc: "参与企业级业务系统研发，正式开启前端工程化之路",
  },
  {
    year: "2022",
    title: "量准（上海）医疗器械有限公司",
    desc: "主导系统与可视化平台开发，积累复杂业务架构经验",
  },
  {
    year: "2023",
    title: "量准（上海）医疗器械有限公司",
    desc: "独立完成多个商业化项目，持续提升产品设计与全栈开发能力",
  },
  {
    year: "2024",
    title: "再惠（上海）网络科技有限公司",
    desc: "深耕现代前端架构与高性能企业级 Web 应用开发",
  },
  {
    year: "2025",
    title: "再惠（上海）网络科技有限公司",
    desc: "专注 AI 产品与现代 Web 技术融合，构建更具创造力的产品",
  },
  {
    year: "2026",
    title: "陆家嘴国泰人寿保险有限责任公司",
    desc: "深耕AI技术学习与落地实践，AI赋能开发，搭建智能应用场景",
  },
];

export default function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const items = sectionRef.current.querySelectorAll(".timeline-item");

      // Animate each item in
      items.forEach((item, i) => {
        gsap.fromTo(
          item,
          { x: i % 2 === 0 ? -60 : 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 75%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      // Progress line animation
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top center",
              end: "bottom center",
              scrub: true,
            },
          },
        );
      }

      return () => {
        ScrollTrigger.getAll()
          .filter((st) => st.vars.trigger === sectionRef.current)
          .forEach((st) => st.kill());
      };
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="absolute top-24 left-6 md:left-24 z-10">
        <p className="text-sm tracking-[0.3em] text-text-secondary uppercase">
          Journey
        </p>
        <div className="mt-4 h-px w-16 bg-gradient-to-r from-accent-purple to-transparent" />
      </div>

      <div className="mx-auto max-w-5xl pl-6 pr-6 pt-24 md:pl-24 md:pr-24 md:pt-32">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />
          <div
            ref={progressRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-purple to-accent-blue md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {timeline.map((item, i) => (
              <div
                key={i}
                className={`timeline-item relative flex items-start gap-4 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block md:w-1/2 md:text-right md:px-12">
                  <span className="text-4xl md:text-6xl font-bold text-white/40">
                    {item.year}
                  </span>
                </div>

                <div className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/20 bg-bg-primary md:absolute md:left-1/2 md:top-0 md:-translate-x-1/2">
                  <div className="h-2 w-2 rounded-full bg-accent-purple" />
                </div>

                <div className="flex-1 md:w-1/2 md:px-12">
                  <span className="text-2xl md:hidden font-bold text-white/40">
                    {item.year}
                  </span>
                  <h3 className="mt-2 md:mt-0 text-lg md:text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 md:mt-2 text-sm text-text-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
