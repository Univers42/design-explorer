import { stats } from "@/data"
import { Reveal } from "./Reveal"

export function Stats() {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="nm-inset grid grid-cols-2 gap-4 rounded-[32px] p-6 sm:p-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-[clamp(1.7rem,4vw,2.4rem)] font-extrabold tracking-tight text-ink">
                  {s.value}
                </p>
                <p className="mt-1 text-[13px] font-semibold text-ink-faint">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
