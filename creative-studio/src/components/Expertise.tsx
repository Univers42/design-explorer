import { ArrowUpRight } from "lucide-react"
import { ParallaxLayer, Reveal } from "./Parallax"
import { EXPERTISE } from "@/data"

export function Expertise() {
  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-paper py-24 text-ink md:py-36"
    >
      {/* Parallax depth label behind the grid */}
      <ParallaxLayer
        speed={-0.5}
        className="pointer-events-none absolute inset-x-0 top-10 select-none"
      >
        <span className="display block text-center text-[26vw] leading-none text-ink/[0.04]">
          CRAFT
        </span>
      </ParallaxLayer>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 md:px-12">
        <Reveal>
          <span className="eyebrow text-accent">What We Do</span>
          <h2 className="display mt-4 max-w-2xl text-4xl uppercase sm:text-5xl md:text-6xl">
            Four Crafts, One Continuous Story
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden border border-ink/15 bg-ink/15 sm:grid-cols-2">
          {EXPERTISE.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="group flex h-full flex-col justify-between gap-12 bg-paper p-8 transition-colors duration-300 hover:bg-accent hover:text-white md:p-12">
                <div className="flex items-start justify-between">
                  <span className="eyebrow text-accent group-hover:text-white/80">
                    0{i + 1}
                  </span>
                  <ArrowUpRight
                    className="opacity-30 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                    size={26}
                  />
                </div>
                <div>
                  <h3 className="display text-2xl uppercase md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65 group-hover:text-white/85 md:text-base">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
