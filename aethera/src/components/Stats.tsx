import { Reveal } from "@/components/Reveal"

const STATS = [
  { n: "120+", l: "Stories shipped" },
  { n: "MMXVI", l: "Founded" },
  { n: "14", l: "Awards & honours" },
  { n: "∞", l: "Pure flows" },
]

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#0a0807] py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, rgba(184,116,58,0.18), rgba(0,0,0,0) 70%)",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-6 sm:px-8 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.08} className="text-center">
            <div className="font-serif text-5xl text-[#f6f4ef] sm:text-6xl">
              {s.n}
            </div>
            <div className="mt-3 text-xs uppercase tracking-[0.25em] text-[#9a9082]">
              {s.l}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
