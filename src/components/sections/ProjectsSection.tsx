import Image from "next/image";
import { projectLinks } from "@/lib/projectLinks";
import DocsImage from "@/assets/images/docs.png";
import CodeVortexImage from "@/assets/images/codevortex.png";
import TazhiveImage from "@/assets/images/tazhive.webp";

// 最新项目排在作品列表首位。
const projects = [
  {
    id: "tazhive",
    title: "泰智汇",
    desc: "面向保险场景的 AI 对话助手，支持保险问答与方案浏览。",
    tag: "AI",
    action: "Open project",
    image: TazhiveImage,
    href: projectLinks.tazhive,
  },
  {
    id: "codevortex",
    title: "CodeVortex",
    desc: "面向企业数字化运营的综合管理解决方案，用于实现业务流程、数据资源与系统权限的高效统一管理。",
    tag: "Web",
    action: "Open project",
    image: CodeVortexImage,
    href: projectLinks.codeVortex,
  },
  {
    id: "blog",
    title: "Blog",
    desc: "个人技术博客，记录开发笔记、技术探索与项目实践。",
    tag: "Docs",
    action: "Read the blog",
    image: DocsImage,
    href: projectLinks.blog,
  },
];

export default function ProjectsSection() {
  return (
    <section id="work" tabIndex={-1} aria-labelledby="selected-works-title" className="workshop-section">
      <div className="section-shell">
        <h2 id="selected-works-title" className="workshop-title">Selected Works</h2>
        <div className="section-rule" aria-hidden="true" />

        <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 md:gap-7">
          {projects.map(({ id, title, desc, tag, action, image, href }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} (opens in a new tab)`}
              aria-describedby={`${id}-description`}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[0.85rem] border border-workshop-line bg-workshop-panel transition-colors duration-200 hover:border-amber focus-visible:border-amber"
            >
              <div className="relative aspect-[3024/1644] overflow-hidden border-b border-workshop-line bg-bg-secondary">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1512px) 642px, (min-width: 768px) 44vw, 88vw"
                  className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025] motion-safe:group-focus-visible:scale-[1.025]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <p className="text-sm text-text-secondary">{tag}</p>
                <h3 className="mt-2 font-serif text-3xl leading-tight transition-colors group-hover:text-amber-hover group-focus-visible:text-amber-hover">{title}</h3>
                <p id={`${id}-description`} lang="zh-CN" className="mt-3 mb-5 text-base leading-relaxed text-text-secondary">{desc}</p>
                <span className="mt-auto flex items-center justify-between gap-3 border-t border-workshop-line pt-4 text-sm font-medium text-amber-hover" aria-hidden="true">
                  {action}
                  <span className="text-lg leading-none transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5">↗</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
