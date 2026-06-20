import { FadeUp } from "@/components/FadeUp"
import { services } from "@/data"

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gradient-brand">
            What we do
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            A full studio behind your next launch
          </h2>
          <p className="mt-4 text-lg text-white/65">
            Strategy, design and engineering under one roof — so nothing gets
            lost in handoff and every detail ships polished.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-2xl glass p-7 transition-transform duration-300 hover:-translate-y-1">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60 [background:radial-gradient(circle,var(--g2),transparent_70%)]"
                />
                <div className="relative">
                  <div className="grid size-12 place-items-center rounded-xl brand-gradient text-white glow-purple">
                    <s.icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">
                    {s.desc}
                  </p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
