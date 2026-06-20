import { SHOWCASE } from "@/data"
import { Reveal } from "./Reveal"

function Card({ src, title, tag }: { src: string; title: string; tag: string }) {
  return (
    <figure className="perspective-stage group relative mx-3 shrink-0">
      <div className="preserve-3d shadow-deep relative h-[280px] w-[210px] overflow-hidden rounded-2xl border border-silver/15 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[transform:rotateY(-10deg)_rotateX(6deg)_translateZ(20px)] md:h-[420px] md:w-[320px]">
        <img src={src} alt={title} loading="lazy" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-abyss/85 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <figcaption className="font-display text-lg text-silver-bright">{title}</figcaption>
          <span className="font-mono text-[11px] uppercase tracking-wide text-gold">{tag}</span>
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_1px_0_rgba(255,255,255,0.12)_inset]" />
      </div>
    </figure>
  )
}

export function Showcase() {
  const loop = [...SHOWCASE, ...SHOWCASE]
  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="mx-auto mb-12 max-w-6xl px-4">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">Selected work</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-silver-bright sm:text-5xl">
            Worlds, not webpages.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-4 max-w-xl text-fog">
            A scrolling reel of immersive products we directed, rendered and engineered — each one built in depth.
          </p>
        </Reveal>
      </div>

      <div className="marquee-mask relative flex overflow-hidden">
        <div className="flex animate-marquee py-4" style={{ willChange: "transform" }}>
          {loop.map((s, i) => (
            <Card key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
