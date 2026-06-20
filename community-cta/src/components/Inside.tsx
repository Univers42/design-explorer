import { INSIDE } from "@/data"
import { MemberStack } from "./MemberStack"

export function Inside() {
  return (
    <section id="inside" className="relative overflow-hidden bg-ink py-24 text-white">
      <div className="aurora absolute inset-0 opacity-50" aria-hidden />
      <div className="grid-noise absolute inset-0 opacity-50" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div className="reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan">
            Inside the membership
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-hero sm:text-5xl">
            More than a newsletter. A home base.
          </h2>
          <p className="mt-4 max-w-md text-lg text-white/70">
            Everything compounds — read the briefing, show up to the live session,
            search the vault, and meet the people building alongside you.
          </p>
          <div className="mt-8">
            <MemberStack tone="dark" count="Join 5,000+ builders inside" />
          </div>
        </div>

        <div className="reveal grid gap-4 sm:grid-cols-2">
          {INSIDE.map((item, i) => (
            <div
              key={item.k}
              className="glass-dark rounded-2xl p-6"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <p className="font-grotesk text-sm font-semibold uppercase tracking-wide text-cyan">
                {item.k}
              </p>
              <p className="mt-2 text-white/85">{item.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
