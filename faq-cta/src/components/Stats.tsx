import { FadeDown } from "@/components/FadeDown"
import { stats } from "@/data"

export function Stats() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {stats.map((s, i) => (
          <FadeDown key={s.label} delay={i * 0.06}>
            <div className="text-center md:text-left">
              <div className="text-4xl font-extrabold tracking-tighter-custom md:text-5xl">
                {s.value}
              </div>
              <div className="mt-1.5 text-sm text-neutral-500">{s.label}</div>
            </div>
          </FadeDown>
        ))}
      </div>
    </section>
  )
}
