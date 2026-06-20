import { Reveal } from "@/components/Reveal"
import { PRINCIPLES } from "@/data"

export function Approach() {
  return (
    <section id="approach" className="relative border-t border-white/10 py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 max-w-2xl">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-xs tracking-[0.4em] text-brass uppercase">
              <span className="h-px w-10 bg-brass/60" />
              The Approach
            </p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-balance text-bone">
              Four principles beneath every line we draw.
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.08}>
              <article className="group h-full bg-[#0e0c0a] p-8 transition-colors duration-500 hover:bg-[#141009] sm:p-10">
                <div className="mb-6 flex items-baseline justify-between">
                  <span className="font-display text-sm tracking-[0.3em] text-brass">
                    {p.no}
                  </span>
                  <span className="h-px flex-1 mx-5 bg-white/10 transition-colors group-hover:bg-brass/40" />
                </div>
                <h3 className="font-display text-2xl text-bone sm:text-[1.7rem]">
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-bone/65">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
