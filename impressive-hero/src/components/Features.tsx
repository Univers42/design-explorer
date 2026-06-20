import Reveal from "./Reveal"
import { features } from "@/data"

export default function Features() {
  return (
    <section id="investing" className="relative px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono-rf text-[11px] uppercase tracking-[0.34em] text-cyan">
            // 02 — Investing
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            Conviction capital, <span className="neon-pink">retro-tuned</span>.
          </h2>
          <p className="mt-5 max-w-xl font-mono-rf text-sm text-muted-foreground sm:text-base">
            Six systems we run on every venture — the operating stack behind a
            VEX check.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-[rgba(0,240,255,0.18)] bg-[rgba(0,240,255,0.1)] sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={f.title} delay={(i % 3) * 90}>
                <div className="group relative h-full bg-[#08061c] p-7 transition-colors duration-300 hover:bg-[#0d0a26]">
                  <div className="inline-grid h-12 w-12 place-items-center rounded-sm border border-[rgba(0,240,255,0.3)] bg-[rgba(0,240,255,0.06)] text-cyan transition-all duration-300 group-hover:glow-cyan">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold uppercase tracking-wide text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 font-mono-rf text-sm leading-relaxed text-muted-foreground">
                    {f.body}
                  </p>
                  <span className="pointer-events-none absolute right-5 top-6 font-mono-rf text-[10px] text-muted-foreground/50">
                    0{i + 1}
                  </span>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
