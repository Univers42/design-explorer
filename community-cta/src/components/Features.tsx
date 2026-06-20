import { Radio, MessagesSquare, Rocket, Users, type LucideIcon } from "lucide-react"
import { FEATURES } from "@/data"

const ICONS: Record<string, LucideIcon> = {
  Radio,
  MessagesSquare,
  Rocket,
  Users,
}

export function Features() {
  return (
    <section id="why" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="reveal mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          Why Orbit
        </p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-hero sm:text-5xl">
          Everything a builder needs, in one feed.
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          We cut the noise so you can focus on the work that moves things forward.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {FEATURES.map((f, i) => {
          const Icon = ICONS[f.icon]
          return (
            <article
              key={f.title}
              className="reveal group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
              style={{ transitionDelay: `${i * 60}ms`, boxShadow: "0 1px 2px rgba(30,34,64,0.04)" }}
            >
              <span
                className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: "radial-gradient(circle,#3651ff,transparent 70%)" }}
                aria-hidden
              />
              <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{f.body}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
