"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import reactVueImg from "@/assets/images/react-vue.png";
import gsapImg from "@/assets/images/gsap.png";
import viteImg from "@/assets/images/vite.png";
import langchainImg from "@/assets/images/langchain.png";
import nestImg from "@/assets/images/nest.png";
import nginxImg from "@/assets/images/nginx.png";
import dockerImg from "@/assets/images/docker.png";
import uniappImg from "@/assets/images/uniapp.png";

type Skill = {
  name: string;
  desc: string;
  image: StaticImageData;
};

const skills: Skill[] = [
  {
    name: "LangChain",
    desc: "串联大模型、工具与记忆，编排 Prompt / RAG / Agent 等工作流。",
    image: langchainImg,
  },
  {
    name: "React / Vue",
    desc: "用组件化方式搭建界面与单页应用，负责页面结构与交互。",
    image: reactVueImg,
  },
  {
    name: "uni-app / Taro",
    desc: "跨端开发小程序与 H5：uni-app 基于 Vue 生态；Taro 支持 React/Vue 写法编译到微信等多端，一套代码多平台上架。",
    image: uniappImg,
  },
  {
    name: "GSAP & Motion",
    desc: "做时间轴与滚动联动动画，控制元素位移、透明度等动效。",
    image: gsapImg,
  },
  {
    name: "Webpack & Vite",
    desc: "打包构建与本地开发服务，把源码转成可部署的前端资源。",
    image: viteImg,
  },
  {
    name: "Node.js / NestJS",
    desc: "以 Node.js 承载服务端与脚本；用 NestJS 做模块化后端——依赖注入、守卫与管道，落地 REST / WebSocket 等接口与业务分层。",
    image: nestImg,
  },
  {
    name: "Nginx",
    desc: "作为反向代理与静态资源服务器，配置负载均衡、HTTPS 终结与缓存，把流量稳妥转发到上游应用。",
    image: nginxImg,
  },
  {
    name: "Docker",
    desc: "用镜像封装运行环境与依赖，一键启停容器；配合 Compose 编排多服务，保证开发、测试与生产部署一致。",
    image: dockerImg,
  },
];

function measureTrack(track: HTMLUListElement) {
  const max = Math.max(0, track.scrollWidth - track.clientWidth);
  const left = Math.min(max, Math.max(0, track.scrollLeft));
  const cards = Array.from(track.children) as HTMLLIElement[];
  // The last group stops at the track boundary, even when its final card sits past it.
  const offsets = [...new Set(cards.map((card) => Math.min(card.offsetLeft, max)))];
  const nearest = offsets.reduce((best, offset, index) => (
    Math.abs(left - offset) < Math.abs(left - offsets[best]) ? index : best
  ), 0);
  return { cards, left, max, nearest, offsets };
}

const controlClass = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-workshop-line bg-workshop-panel text-xl text-amber-hover transition-colors hover:border-amber hover:bg-bg-secondary aria-disabled:cursor-default aria-disabled:text-text-secondary/55 aria-disabled:hover:border-workshop-line aria-disabled:hover:bg-workshop-panel";

export default function SkillsSection() {
  const trackRef = useRef<HTMLUListElement>(null);
  const pendingIndex = useRef<number | null>(null);
  const [range, setRange] = useState({ first: 1, last: 1, atStart: true, atEnd: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;

    function updateRange() {
      frame = 0;
      if (!track) return;
      const { cards, left, max, nearest, offsets } = measureTrack(track);
      const start = offsets[nearest];
      const end = start + track.clientWidth;
      // Measure a snapped position so the next card's preview does not enter the count.
      const visible = cards.map((card, index) => ({ card, index: index + 1 })).filter(({ card }) => (
        card.offsetLeft >= start - 1 && card.offsetLeft + card.offsetWidth <= end + 1
      ));
      const nextRange = {
        first: visible[0]?.index ?? 1,
        last: visible[visible.length - 1]?.index ?? 1,
        atStart: left <= 1,
        atEnd: max - left <= 1,
      };
      if (pendingIndex.current !== null && Math.abs(left - offsets[pendingIndex.current]) <= 1) {
        pendingIndex.current = null;
      }
      setRange((current) => (
        current.first === nextRange.first && current.last === nextRange.last &&
        current.atStart === nextRange.atStart && current.atEnd === nextRange.atEnd
          ? current : nextRange
      ));
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateRange);
    }

    const resizeObserver = new ResizeObserver(() => {
      pendingIndex.current = null;
      scheduleUpdate();
    });
    resizeObserver.observe(track);
    track.addEventListener("scroll", scheduleUpdate, { passive: true });
    updateRange();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      track.removeEventListener("scroll", scheduleUpdate);
    };
  }, []);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const { offsets, left, nearest } = measureTrack(track);
    const next = Math.max(0, Math.min(offsets.length - 1, (pendingIndex.current ?? nearest) + direction));
    if (Math.abs(left - offsets[next]) <= 1 && pendingIndex.current === null) return;
    pendingIndex.current = next;
    track.scrollTo({ left: offsets[next] });
  }

  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="workshop-section">
      <div className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <h2 id="skills-title" className="workshop-title">Skills &amp; Expertise</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2">
            <span role="status" className="mr-2 text-sm whitespace-nowrap text-text-secondary tabular-nums">
              <span className="sr-only">Showing skills </span>
              {range.first === range.last ? range.first : `${range.first}–${range.last}`} / {skills.length}
            </span>
            <button type="button" aria-label="Previous skill" aria-controls="skills-track" aria-disabled={range.atStart} tabIndex={range.atStart ? -1 : undefined} className={controlClass} onClick={() => { if (!range.atStart) move(-1); }}>
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" aria-label="Next skill" aria-controls="skills-track" aria-disabled={range.atEnd} tabIndex={range.atEnd ? -1 : undefined} className={controlClass} onClick={() => { if (!range.atEnd) move(1); }}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <ul
          id="skills-track"
          ref={trackRef}
          tabIndex={0}
          aria-label="Skill cards"
          className="skills-track mt-6 rounded-[0.85rem] md:mt-9"
          data-lenis-prevent-horizontal
          onPointerDown={() => { pendingIndex.current = null; }}
          onWheel={() => { pendingIndex.current = null; }}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }}
        >
          {skills.map(({ name, image, desc }) => (
            <li key={name} className="min-w-0 snap-start overflow-hidden rounded-[0.85rem] border border-workshop-line bg-workshop-panel">
              <div className="relative m-2.5 aspect-square overflow-hidden rounded-lg bg-bg-secondary md:m-3">
                <Image src={image} alt="" fill className="object-cover" sizes="(min-width: 1512px) 398px, (min-width: 1024px) 29vw, (min-width: 768px) 43vw, 78vw" />
              </div>
              <div className="px-4 pt-2 pb-5 md:px-5 md:pb-6">
                <h3 className="font-serif text-2xl leading-tight md:text-3xl">{name}</h3>
                <p lang="zh-CN" className="mt-2.5 text-sm leading-relaxed text-text-secondary md:text-base">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
