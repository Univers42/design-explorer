import { ParallaxLayer, Reveal } from "./Parallax"
import { STUDIOS } from "@/data"

export function Studios() {
  return (
    <section
      id="studios"
      className="relative overflow-hidden bg-ink py-24 md:py-36"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 md:px-12">
        <Reveal>
          <span className="eyebrow text-accent-soft">Selected Work</span>
          <h2 className="display mt-4 max-w-3xl text-4xl uppercase text-foreground sm:text-5xl md:text-6xl">
            Studios We Helped Set In Motion
          </h2>
        </Reveal>

        <div className="mt-16 flex flex-col">
          {STUDIOS.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.06}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }}
                className="group relative flex cursor-pointer items-center justify-between gap-4 border-t border-white/10 py-8 transition-colors last:border-b hover:bg-white/[0.03] md:py-10"
              >
                {/* Parallax color blob revealed on hover */}
                <ParallaxLayer
                  speed={0.4}
                  className="pointer-events-none absolute right-1/3 top-1/2 -translate-y-1/2"
                >
                  <span
                    className="block h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-80 md:h-40 md:w-40"
                    style={{ background: s.hue }}
                  />
                </ParallaxLayer>

                <div className="relative flex items-baseline gap-5">
                  <span className="eyebrow text-foreground/40">
                    0{i + 1}
                  </span>
                  <span className="display text-3xl uppercase text-foreground transition-transform duration-300 group-hover:translate-x-2 md:text-6xl">
                    {s.name}
                  </span>
                </div>
                <div className="relative flex flex-col items-end gap-1 text-right">
                  <span className="eyebrow text-accent-soft">{s.tag}</span>
                  <span className="text-xs text-foreground/40 md:text-sm">
                    {s.year}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
