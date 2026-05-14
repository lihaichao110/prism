# PRISM · 棱镜

> **一束白光穿过棱镜，折射出整个光谱。**
> 
> 这里不是简历，也不是作品集。这里是所有创作的折射原点——
> 每一个独立项目，在此汇聚成一束完整的光。

---

## What is this?

**棱镜** 是我的个人品牌中枢与项目聚合平台。

它不做信息的堆叠，而做气场的传递。打开它的瞬间，你会知道：这个人是来真的。

---

## Stack

| Layer | Tech |
|-------|------|
| Framework | [Next.js](https://nextjs.org) 16 + [React](https://react.dev) 19 + [TypeScript](https://typescriptlang.org) 5 |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4 |
| Motion | [GSAP](https://gsap.com) 3 + ScrollTrigger + [Lenis](https://lenis.studiofreight.com) |
| Type | [split-type](https://github.com/lukePeavey/SplitType) |
| Deploy | Static Export |

---

## Local Dev

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
```

Static output lands in `dist/`.

---

## Structure

```
src/
  app/              # Next.js app router
  components/
    ui/             # GlowCursor, GlassCard, MagneticButton, SplitText
    sections/       # Hero, About, Skills, Projects, Timeline, Climax, Footer
  lib/              # GSAP registry + utils
public/
  images/           # Placeholder assets
```

---

## Design Notes

- **Dark Luxury** palette: `#050505` / `#7C3AED` / `#00D9FF`
- **Motion-first**: every section is scroll-driven via GSAP
- **No progress bars, no templates**: Skills are shown as horizontal glass cards, not percentages
- **Accessible**: `prefers-reduced-motion` fallback included

---

## License

MIT — do whatever you want, just don't make it boring.

---

*Built with obsession.*
