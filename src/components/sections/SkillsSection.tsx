"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "@/lib/gsap";
import GlassCard from "@/components/ui/GlassCard";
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
  /** 卡片顶部配图（每卡最多一张） */
  image?: StaticImageData;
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

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !trackRef.current) return;

      const track = trackRef.current;
      const sectionEl = sectionRef.current;

      const getScrollDistance = () => {
        const viewW = sectionEl.clientWidth;
        const totalW = Math.max(track.scrollWidth, track.offsetWidth);
        return Math.max(0, totalW - viewW);
      };

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const ro = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });
      ro.observe(track);
      ro.observe(sectionEl);

      return () => {
        ro.disconnect();
        ScrollTrigger.getAll()
          .filter((st) => st.vars.trigger === sectionRef.current)
          .forEach((st) => st.kill());
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden"
    >
      <div className="absolute top-24 left-6 md:left-24 z-10">
        <p className="text-sm tracking-[0.3em] text-text-secondary uppercase">
          Skills & Expertise
        </p>
        <div className="mt-4 h-px w-16 bg-gradient-to-r from-accent-purple to-transparent" />
      </div>

      <div
        ref={trackRef}
        className="flex h-full min-w-full w-max items-center pl-6 md:pl-24 pr-6 md:pr-24 will-change-transform"
      >
        <div className="flex shrink-0 gap-8">
          {skills.map((skill, i) => (
            <GlassCard
              key={i}
              className="group relative flex min-h-0 w-[80vw] shrink-0 flex-col p-0 aspect-square md:w-[400px] md:aspect-square noise-bg"
            >
              {skill.image ? (
                <div className="relative z-10 min-h-0 flex-1 basis-0">
                  <Image
                    src={skill.image}
                    alt={skill.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 80vw, 400px"
                  />
                </div>
              ) : (
                <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col">
                  <div className="mt-auto shrink-0 px-6 pb-6 pt-6">
                    <span className="text-xs text-text-secondary tracking-widest uppercase">
                      0{i + 1}
                    </span>
                    <h3 className="mt-2 text-2xl md:text-3xl font-bold text-white">
                      {skill.name}
                    </h3>
                    <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
