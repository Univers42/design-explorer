import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { chapters } from "@/data"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

// Self-contained "plate" visual: layered synth gradient + wireframe specimen.
function Plate({
  grad,
  accent,
}: {
  grad: [string, string, string]
  accent: string
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 90% at 30% 10%, ${grad[0]}, transparent 55%), radial-gradient(120% 100% at 90% 100%, ${grad[1]}, transparent 60%), ${grad[2]}`,
        }}
      />
      {/* grid floor */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 opacity-60"
        style={{
          backgroundImage: `linear-gradient(${accent}88 1px, transparent 1px), linear-gradient(90deg, ${accent}66 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          transform: "perspective(360px) rotateX(64deg)",
          transformOrigin: "50% 100%",
          maskImage: "linear-gradient(to top, black, transparent)",
        }}
      />
      {/* wireframe "specimen" */}
      <svg
        viewBox="0 0 200 140"
        className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-[58%]"
        style={{ filter: `drop-shadow(0 0 14px ${accent})` }}
        aria-hidden
      >
        <g fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.85">
          <path d="M20 90 Q50 40 110 50 Q150 56 180 38" />
          <path d="M180 38 Q188 46 182 56 Q176 60 168 54" />
          <path d="M110 50 L100 92 M88 56 L80 96 M70 60 L64 98 M52 70 L48 100" />
          <path d="M150 54 L160 96 M135 53 L142 98" />
          <circle cx="178" cy="44" r="2.4" fill={accent} stroke="none" />
        </g>
        <g stroke={accent} strokeWidth="0.8" opacity="0.5">
          <path d="M20 90 L40 70 L70 60 L110 50 L150 54 L180 38" fill="none" />
        </g>
      </svg>
      {/* scanline glaze */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.18)_3px,rgba(0,0,0,0.18)_4px)] mix-blend-multiply opacity-60" />
    </div>
  )
}

export function Chapters() {
  const [active, setActive] = useState(2)

  useEffect(() => {
    const id = setInterval(() => setActive((p) => (p + 1) % chapters.length), 4200)
    return () => clearInterval(id)
  }, [])

  const ch = chapters[active]

  return (
    <section id="chapters" className="relative border-t border-[rgba(138,77,255,0.25)] py-24 md:py-32">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-hud text-xs uppercase tracking-[0.35em] text-[#19e3ff]">
                ▚ 05 CHAPTERS / DEEP-TIME ARCHIVE
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight md:text-6xl">
                Pick your <span className="neon-pink">era</span>
              </h2>
            </div>
            <p className="max-w-sm font-body text-sm text-[#9b93cf]">
              The reel auto-cycles. Tap any chapter to lock the channel and read
              the transmission.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_minmax(0,420px)]">
          {/* big viewer */}
          <Reveal y={36}>
            <div className="panel relative aspect-[16/11] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={ch.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Plate grad={ch.grad} accent={ch.accent} />
                </motion.div>
              </AnimatePresence>

              {/* HUD overlay */}
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 md:p-7">
                <div className="flex items-start justify-between">
                  <span
                    className="border px-2.5 py-1 font-hud text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm"
                    style={{ borderColor: ch.accent, color: ch.accent }}
                  >
                    {ch.tag}
                  </span>
                  <span className="font-display text-5xl font-black text-white/15 md:text-7xl">
                    {ch.index}
                  </span>
                </div>
                <div>
                  <p className="font-hud text-[11px] uppercase tracking-[0.25em] text-white/70">
                    {ch.era}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white md:text-4xl">
                    {ch.name}
                  </h3>
                  <p className="mt-2 max-w-md font-body text-sm leading-relaxed text-white/80">
                    {ch.blurb}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* channel list */}
          <Reveal y={36} delay={0.1}>
            <ul className="flex h-full flex-col gap-2">
              {chapters.map((c, i) => {
                const on = i === active
                return (
                  <li key={c.id}>
                    <button
                      onClick={() => setActive(i)}
                      className={cn(
                        "group flex w-full cursor-pointer items-center gap-4 border px-4 py-4 text-left transition-all duration-200",
                        on
                          ? "border-[rgba(25,227,255,0.6)] bg-[rgba(25,227,255,0.08)] shadow-[0_0_22px_rgba(25,227,255,0.2)]"
                          : "border-[rgba(138,77,255,0.25)] bg-[rgba(12,7,38,0.5)] hover:border-[rgba(138,77,255,0.6)]"
                      )}
                    >
                      <span
                        className="font-display text-lg font-bold tabular-nums"
                        style={{ color: on ? c.accent : "#6f689c" }}
                      >
                        {c.index}
                      </span>
                      <span className="flex-1">
                        <span
                          className={cn(
                            "block font-display text-sm font-semibold uppercase tracking-wide transition-colors",
                            on ? "text-white" : "text-[#cfc8ff] group-hover:text-white"
                          )}
                        >
                          {c.name}
                        </span>
                        <span className="block font-hud text-[10px] uppercase tracking-[0.18em] text-[#7d76b3]">
                          {c.era}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={cn(
                          "size-4 shrink-0 transition-all",
                          on ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                        )}
                        style={{ color: c.accent }}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
