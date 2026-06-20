import { FadeUp } from "@/components/FadeUp"
import { stats } from "@/data"

export function About() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass-strong iridescent-rim grid gap-10 rounded-[2.5rem] p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
          <FadeUp>
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-white/80">
              // About
            </p>
            <h2 className="mt-3 font-display text-4xl uppercase leading-[0.9] text-white sm:text-5xl">
              Bold ideas,
              <br />
              <span className="chromatic">liquid execution</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85">
              I partner with founders and creative teams to design products that
              feel alive — fluid interactions, confident type and interfaces
              people remember. Eight years in, I still chase that one detail that
              makes a brand unforgettable.
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.v}
                  className="glass fluid-transition rounded-2xl p-5 text-center hover:-translate-y-1 hover:bg-white/20"
                >
                  <div className="font-display text-4xl text-white">{s.k}</div>
                  <div className="mt-1 text-[0.7rem] uppercase tracking-widest text-white/75">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
