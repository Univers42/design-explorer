import { FadeUp } from "@/components/FadeUp"
import { Star } from "lucide-react"
import { PRAISE } from "@/data"

export function Praise() {
  return (
    <section id="praise" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-fuchsia uppercase">
            What readers say
          </p>
          <h2 className="mt-3 font-serif text-4xl font-black tracking-tight sm:text-5xl">
            Praise through the <span className="text-gradient">pane.</span>
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PRAISE.map((p, i) => (
            <FadeUp key={p.source} delay={i * 0.1}>
              <figure className="glass glass-sheen flex h-full flex-col rounded-3xl p-7">
                <div className="flex items-center justify-between">
                  <span className="flex">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="size-4 fill-peach text-peach" />
                    ))}
                  </span>
                  <span className="rounded-full border border-[var(--glass-border)] bg-white/45 px-2.5 py-1 text-[11px] font-semibold text-foreground/70">
                    {p.outlet}
                  </span>
                </div>
                <blockquote className="mt-5 flex-1 font-serif text-lg leading-relaxed text-foreground/85">
                  “{p.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-fuchsia">
                  {p.source}
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
