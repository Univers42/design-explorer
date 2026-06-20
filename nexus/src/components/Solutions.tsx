import { SOLUTIONS } from "@/data"
import { Reveal } from "./Reveal"

export function Solutions() {
  return (
    <section id="solutions" className="layer-bg relative py-24 sm:py-32">
      <div className="grid-plane absolute inset-0 opacity-40" />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="font-akshar text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Our Solutions
          </span>
          <h2 className="mt-3 font-akshar text-3xl font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
            A stack built in{" "}
            <span className="heading-gradient">deliberate layers</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every engagement separates concerns into clean planes — so each one
            can move at its own pace without destabilizing the rest.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <article className="layer-card group h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary text-white elev-2 transition-transform duration-500 group-hover:-translate-y-1">
                    <s.icon className="size-6" />
                  </span>
                  <span className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {s.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-akshar text-xl font-medium text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
