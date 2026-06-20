import { FEATURES } from "@/data"

export function Features() {
  return (
    <section id="mission" className="relative mx-auto max-w-7xl px-5 py-24 sm:py-32">
      <div className="reveal mx-auto max-w-2xl text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Mission Control
        </span>
        <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-cinema sm:text-5xl">
          Everything your fleet needs, in orbit
        </h2>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          One cinematic command surface for telemetry, maneuvers and ground
          contact — engineered for the calm of a real mission-control room.
        </p>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <article
            key={f.title}
            className="glass reveal group rounded-3xl p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-white/15"
            style={{ transitionDelay: `${(i % 3) * 70}ms` }}
          >
            <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-accent/25 to-accent-2/15 text-accent ring-1 ring-inset ring-white/10 transition-colors group-hover:text-accent-3">
              <f.icon className="size-6" />
            </div>
            <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
              {f.title}
            </h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
              {f.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
