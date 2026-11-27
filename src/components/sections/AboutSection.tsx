import Image from "next/image";
import personalImage from "@/assets/images/personal.png";

export default function AboutSection() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="workshop-section border-y border-workshop-line bg-bg-secondary">
      <div className="section-shell grid items-center gap-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-x-[7%] md:gap-y-0">
        <div className="md:col-start-2 md:row-start-1 md:self-end">
          <h2 id="about-title" className="workshop-title">
            I build <em className="text-amber-hover">digital</em> experiences.
          </h2>
          <div className="section-rule" aria-hidden="true" />
        </div>

        {/* Keep the heading first in reading order while the portrait sits to its left on desktop. */}
        <div className="relative aspect-square overflow-hidden rounded-[0.85rem] border border-workshop-line md:col-start-1 md:row-span-2 md:row-start-1">
          <Image
            src={personalImage}
            alt="Portrait of Li Haichao"
            fill
            className="object-cover"
            sizes="(min-width: 1512px) 488px, (min-width: 768px) 34vw, 88vw"
          />
        </div>

        <div lang="zh-CN" className="max-w-xl space-y-4 text-base leading-loose text-text-secondary md:col-start-2 md:row-start-2 md:mt-6 md:self-start md:text-lg">
          <p>
            我们需要的不是快速找到答案的能力，而是不回避问题的态度。
            在人工智能可以提供答案的时代，你还会继续问哪些问题？
          </p>
          <p>永远没有正确的选择，要让选择变得正确。</p>
        </div>
      </div>
    </section>
  );
}
