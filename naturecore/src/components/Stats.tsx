import { FadeDown } from "@/components/FadeDown"
import { stats } from "@/data"

export function Stats() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#064E3B] px-6 py-14 text-white md:px-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <FadeDown key={s.label} delay={i * 0.08}>
              <p className="text-4xl font-bold tracking-tight-custom md:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-white/70">{s.label}</p>
            </FadeDown>
          ))}
        </div>
      </div>
    </section>
  )
}
