import { useRef } from "react"
import { services, stats } from "@/data"
import { FadeUp } from "./FadeUp"

function ServiceCard({
  icon: Icon,
  title,
  body,
}: (typeof services)[number]) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${e.clientX - r.left}px`)
    el.style.setProperty("--my", `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} onMouseMove={onMove} className="aurora-card p-7">
      <div className="liquid-glass mb-5 flex size-12 items-center justify-center rounded-2xl">
        <Icon className="size-5 text-aurora-cyan" />
      </div>
      <h3 className="mb-2 text-2xl">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  )
}

export function Studio() {
  return (
    <section id="studio" className="relative overflow-hidden py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <FadeUp>
          <p className="mb-3 text-sm tracking-[0.2em] text-aurora-cyan uppercase">
            The Studio
          </p>
          <h2 className="max-w-3xl text-balance text-4xl leading-[1.05] sm:text-6xl">
            A small studio with an{" "}
            <span className="aurora-text">aurora-wide</span> range.
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.06}>
              <ServiceCard {...s} />
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.1}>
          <div className="liquid-glass mt-14 grid grid-cols-2 gap-6 rounded-3xl p-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="aurora-text font-display text-4xl sm:text-5xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs tracking-wide text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
