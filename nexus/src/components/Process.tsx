import { PROCESS } from "@/data"
import { Reveal } from "./Reveal"

export function Process() {
  return (
    <section id="team" className="layer-bg relative py-24 sm:py-32">
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-akshar text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
            How We Work
          </span>
          <h2 className="mt-3 font-akshar text-3xl font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
            Four planes, <span className="heading-gradient">one trajectory</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our delivery model elevates your platform one layer at a time.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08}>
              <div
                className="layer-card group h-full p-6"
                style={{ marginTop: `${(i % 2) * 1.5}rem` }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-akshar text-5xl font-bold text-muted">
                    {p.step}
                  </span>
                  <span className="grid size-11 place-items-center rounded-xl bg-[linear-gradient(135deg,#1f6feb,#15c8e0)] text-white elev-2 transition-transform duration-500 group-hover:scale-110">
                    <p.icon className="size-5" />
                  </span>
                </div>
                <h3 className="mt-4 font-akshar text-xl font-medium text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
