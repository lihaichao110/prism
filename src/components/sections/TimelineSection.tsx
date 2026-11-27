"use client";

import { useEffect, useRef, useState } from "react";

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
  const listRef = useRef<HTMLOListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const entries = Array.from(listRef.current?.children ?? []);
    let frame = 0;

    function updateYear() {
      frame = 0;
      // Highlight the latest year that has reached the reading area of the viewport.
      const readingLine = Math.min(250, window.innerHeight * 0.38);
      setActiveIndex(Math.max(0, entries.findLastIndex((entry) => entry.getBoundingClientRect().top <= readingLine)));
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateYear);
    }

    updateYear();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <section id="journey" tabIndex={-1} aria-labelledby="journey-title" className="workshop-section border-t border-workshop-line bg-bg-secondary">
      <div className="section-shell grid gap-5 md:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:gap-16">
        <div>
          <h2 id="journey-title" className="workshop-title">Journey</h2>
          <div className="section-rule" aria-hidden="true" />
        </div>

        <ol ref={listRef} className="[--timeline-gap:0.75rem] [--year-column:3rem] md:[--timeline-gap:1.5rem] md:[--year-column:5rem]">
          {timeline.map(({ year, title, desc }, index) => (
            <li
              key={year}
              data-active={index === activeIndex ? "true" : undefined}
              className="group relative grid grid-cols-[var(--year-column)_0.75rem_minmax(0,1fr)] gap-x-(--timeline-gap) pt-5 before:absolute before:top-8 before:-bottom-8 before:left-[calc(var(--year-column)+var(--timeline-gap)+0.375rem)] before:w-px before:bg-workshop-line last:before:hidden md:pt-6 md:before:top-9 md:before:-bottom-9"
            >
              <time dateTime={year} className="font-serif text-[1.35rem] leading-none text-text-secondary transition-colors group-data-[active=true]:text-amber-hover md:text-[2rem]">
                {year}
              </time>
              <span aria-hidden="true" className="relative mt-1.5 size-3 rounded-full border border-amber/55 bg-bg-secondary transition-colors group-data-[active=true]:bg-amber md:mt-2.5" />
              <div lang="zh-CN" className="border-b border-workshop-line pb-5 group-last:border-b-0 group-last:pb-0 md:pb-6">
                <h3 className="text-base font-medium leading-snug md:text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
