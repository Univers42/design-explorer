import { features } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const accentMap = {
  pink: {
    glow: "from-white via-[#ff8ad0] to-[#ff2e9a]",
    text: "text-[#3a0030]",
    ring: "group-hover:shadow-[0_0_40px_-6px_rgba(255,46,154,0.6)]",
  },
  cyan: {
    glow: "from-white via-[#9ffcff] to-[#00b3ff]",
    text: "text-[#003a4a]",
    ring: "group-hover:shadow-[0_0_40px_-6px_rgba(0,179,255,0.6)]",
  },
  purple: {
    glow: "from-white via-[#e0a8ff] to-[#9400d3]",
    text: "text-[#22003a]",
    ring: "group-hover:shadow-[0_0_40px_-6px_rgba(148,0,211,0.6)]",
  },
}

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-4 py-24">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center">
        <span className="y2k-pill mb-5">✦ The toolkit</span>
        <h2
          className="text-balance text-4xl font-black tracking-tight sm:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="chrome-text">Everything you need</span>{" "}
          <span className="holo-text">to ship</span>
        </h2>
        <p className="mt-4 text-white/70">
          A loud, glossy stack of blox that turns "someday" into "shipped" — no
          terminals, no tags, no tears.
        </p>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => {
          const a = accentMap[f.accent]
          return (
            <Reveal key={f.title} delay={i * 0.06}>
              <div
                className={cn(
                  "chrome-panel group h-full rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1",
                  a.ring
                )}
              >
                <span
                  className={cn(
                    "mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-b shadow-[inset_0_2px_2px_rgba(255,255,255,0.9)]",
                    a.glow
                  )}
                >
                  <f.icon className={cn("h-6 w-6", a.text)} strokeWidth={2.5} />
                </span>
                <h3
                  className="mb-2 text-lg font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/70">{f.body}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
