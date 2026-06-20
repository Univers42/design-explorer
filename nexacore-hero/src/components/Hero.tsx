import { ArrowRight, Play } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { Gauge } from "./Gauge"
import { FadeUp } from "./FadeUp"

export function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4 pb-20 pt-28">
      {/* Full-bleed video behind the console glass */}
      <VideoBg src="/hero.mp4" />

      {/* Tinted glass over the video so engraved text stays legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#11130f]/55 via-[#11130f]/35 to-[#0c0d0a]/85" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 z-10"
        style={{ background: "linear-gradient(to bottom, transparent, #c6c2b8)" }}
      />

      {/* The control-deck bezel */}
      <FadeUp className="relative z-20 w-full max-w-5xl">
        <div className="tex-brushed tex-noise sk-raised sk-gloss relative rounded-[2rem] border border-black/15 p-2 sm:p-3">
          {/* corner rivets */}
          {["left-3 top-3", "right-3 top-3", "left-3 bottom-3", "right-3 bottom-3"].map((p) => (
            <span
              key={p}
              className={`absolute ${p} grad-steel sk-inset z-30 size-3 rounded-full`}
              aria-hidden="true"
            />
          ))}

          {/* Inner dark instrument face */}
          <div className="tex-leather tex-noise sk-inset relative overflow-hidden rounded-[1.5rem] px-6 py-12 text-center sm:px-12 sm:py-16">
            {/* faint screen scanline sheen */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(0deg,#fff_0_1px,transparent_1px_3px)]" />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
              {/* Eyebrow plate with LED */}
              <span className="grad-steel sk-raised tex-noise inline-flex items-center gap-2.5 rounded-full border border-black/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#2c2a24]">
                <span className="sk-led size-2 rounded-full text-led bg-led animate-led-pulse" />
                Infrastructure Built to Last
              </span>

              <h1 className="font-display text-balance text-4xl font-bold leading-[1.05] text-[#f6f1e4] sk-emboss-dark sm:text-6xl">
                Engineer and scale{" "}
                <span className="bg-gradient-to-r from-brass-light via-brass to-copper bg-clip-text text-transparent">
                  with clarity.
                </span>
              </h1>

              <p className="max-w-xl text-pretty text-base leading-relaxed text-[#cfc6b0] sm:text-lg">
                NexaCore is the control deck for enterprise infrastructure operations.
                Provision fleets, read every node like an instrument, and scale on
                demand — all from one machined, tactile console.
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="grad-brass sk-gloss sk-key tex-noise group inline-flex cursor-pointer items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold text-[#2a1d09] transition active:translate-y-px active:sk-key-press"
                >
                  Take the Controls
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#showcase"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector("#showcase")?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="grad-steel sk-gloss sk-key tex-noise inline-flex cursor-pointer items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-[#2a281f] transition active:translate-y-px active:sk-key-press"
                >
                  <Play size={15} />
                  Watch the Deck
                </a>
              </div>

              {/* Instrument row: live gauges */}
              <div className="mt-8 grid w-full grid-cols-3 gap-3 sm:gap-4">
                <Gauge label="LOAD" value="63%" needle={18} />
                <Gauge label="UPTIME" value="99.99%" needle={-40} tone="green" />
                <Gauge label="LATENCY" value="38ms" needle={-12} />
              </div>
            </div>
          </div>
        </div>

        {/* Engraved maker's mark under the deck */}
        <p className="mt-4 text-center font-mono text-[0.7rem] uppercase tracking-[0.3em] text-foreground/45 sk-engrave">
          NexaCore · Model NC-12 · Calibrated 2026
        </p>
      </FadeUp>
    </section>
  )
}
