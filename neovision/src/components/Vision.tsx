import { FadeUp } from "@/components/FadeUp"
import { SectionHeader } from "@/components/SectionHeader"
import { STATS } from "@/data"

export function Vision() {
  return (
    <section id="vision" className="relative mx-auto max-w-7xl px-5 py-24 md:px-12 md:py-32">
      <SectionHeader
        eyebrow="The Vision"
        title={
          <>
            Reality is just the{" "}
            <span className="text-gradient">starting resolution.</span>
          </>
        }
        body="NeoVision is a spatial computing platform built to dissolve the line between the physical and the digital. A neural vision engine, custom silicon, and a creative studio — engineered to render worlds that feel real enough to live in."
      />

      <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] md:grid-cols-4">
        {STATS.map((s, i) => (
          <FadeUp
            key={s.label}
            delay={i * 0.08}
            className="bg-card/40 px-6 py-10 text-center transition-colors hover:bg-card/70"
          >
            <div className="font-display text-3xl font-light text-foreground md:text-4xl">
              {s.value}
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {s.label}
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
