import { ArrowUpRight } from "lucide-react"
import Reveal from "./Reveal"
import { building } from "@/data"

export default function Building() {
  return (
    <section
      id="building"
      className="relative overflow-hidden px-5 py-24 sm:px-6"
    >
      {/* grid horizon backdrop */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] opacity-50">
        <div className="grid-horizon absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono-rf text-[11px] uppercase tracking-[0.34em] text-pink">
            // 03 — Building
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            Ventures currently <span className="neon-cyan">in orbit</span>.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {building.map((b, i) => (
            <Reveal key={b.title} delay={i * 120}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-md rf-panel transition-all duration-300 hover:glow-pink">
                {/* visual panel */}
                <div
                  className="relative h-40 overflow-hidden"
                  style={{
                    background:
                      i === 0
                        ? "linear-gradient(135deg,#0a0a2e,#2b6bff)"
                        : i === 1
                        ? "linear-gradient(135deg,#1a0a2e,#ff2ea6)"
                        : "linear-gradient(135deg,#0a1a2e,#00f0ff)",
                  }}
                >
                  <div className="absolute inset-0 starfield opacity-50" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2">
                    <div className="grid-horizon absolute inset-0 opacity-70" />
                  </div>
                  <span className="absolute left-4 top-4 rounded-sm bg-black/60 px-2 py-1 font-mono-rf text-[10px] font-bold uppercase tracking-[0.2em] text-cyan">
                    {b.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                      {b.title}
                    </h3>
                    <ArrowUpRight className="size-5 shrink-0 text-pink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-2 flex-1 font-mono-rf text-sm text-muted-foreground">
                    {b.desc}
                  </p>
                  <div className="mt-4 scanline-divider w-full" />
                  <div className="mt-4 font-mono-rf text-xs uppercase tracking-[0.2em] text-cyan">
                    {b.stat}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
