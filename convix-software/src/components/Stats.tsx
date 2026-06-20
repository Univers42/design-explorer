import { Reveal } from "./Reveal"
import { stats } from "@/data"

export function Stats() {
  return (
    <section className="bg-[#f7f5f1] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="feature-card rounded-2xl border border-neutral-200 bg-white p-6 text-center">
                <p
                  className="text-neutral-900"
                  style={{
                    fontSize: "clamp(28px, 5vw, 44px)",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.value}
                </p>
                <p className="mt-1 text-[13px] text-neutral-500">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
