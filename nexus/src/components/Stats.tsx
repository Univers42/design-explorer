import { STATS } from "@/data"
import { Reveal } from "./Reveal"

export function Stats() {
  return (
    <section className="relative -mt-px bg-primary py-20 text-white">
      <div className="grid-plane absolute inset-0 opacity-[0.08]" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_120%_at_85%_0%,rgba(31,111,235,0.4),transparent_60%),radial-gradient(50%_120%_at_10%_100%,rgba(21,200,224,0.25),transparent_60%)]"
      />
      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm elev-3 transition-transform duration-500 hover:-translate-y-1.5">
              <p className="font-akshar text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-sm text-white/65">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
