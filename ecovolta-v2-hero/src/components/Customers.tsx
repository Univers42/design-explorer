import { CUSTOMERS } from "@/data"
import { Reveal } from "./Reveal"

/** Scrolling logo marquee that slows on hover (subtle micro-interaction). */
export function Customers() {
  const row = [...CUSTOMERS, ...CUSTOMERS]
  return (
    <section id="customers" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-[1110px] px-6">
        <Reveal>
          <p
            className="text-center text-sm uppercase tracking-[0.22em] text-muted"
            style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
          >
            Revenue teams that let the agent do outbound
          </p>
        </Reveal>

        <div
          className="group relative mt-8 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          }}
        >
          <div className="flex w-max gap-3 [animation:marquee_26s_linear_infinite] group-hover:[animation-play-state:paused]">
            {row.map((c, i) => (
              <div
                key={i}
                className="tactile flex h-14 min-w-[160px] items-center justify-center gap-2 rounded-xl border border-line bg-white/70 px-6 text-lg text-ink-soft/70 hover:text-ink"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-accent to-[var(--color-glow)]" />
                {c.name}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </section>
  )
}
