import { Reveal } from "./Reveal"
import { features } from "@/data"

/* Feature grid (3-col, hover-lift cards, icon containers, vibrant per-card
   accents) — the heart of the Feature-Rich Showcase style. */
export function Features() {
  return (
    <section id="features" className="bg-[#f7f5f1] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ef4d23]/20 bg-[#fff1ec] px-3 py-1 text-[12px] font-medium text-[#ef4d23]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ef4d23]" />
              Everything in one place
            </span>
            <h2
              className="mt-5 text-balance text-neutral-900"
              style={{
                fontSize: "clamp(28px, 5vw, 46px)",
                lineHeight: 1.08,
                fontWeight: 500,
                letterSpacing: "-0.02em",
              }}
            >
              One platform for the whole{" "}
              <span className="font-serif-italic">PR workflow</span>
            </h2>
            <p className="mt-4 text-[15px] text-neutral-600 sm:text-[16px]">
              Monitor, pitch, report and plan without ever leaving Convix. Six
              tightly-integrated modules that replace your whole agency stack.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={f.title} delay={i * 0.06}>
                <article className="feature-card group h-full rounded-2xl border border-neutral-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${f.accent} 12%, white)`,
                        color: f.accent,
                      }}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span
                      className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${f.accent} 10%, white)`,
                        color: f.accent,
                      }}
                    >
                      {f.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[18px] font-semibold tracking-tight text-neutral-900">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-neutral-600">
                    {f.desc}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
