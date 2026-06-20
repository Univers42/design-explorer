import { FadeUp } from "./FadeUp"
import { features, stats } from "@/data"

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-5 py-24 md:px-10">
      <FadeUp className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-iridescent">
          Why Neuralyn
        </p>
        <h2 className="glow-text text-4xl font-medium tracking-[-1px] md:text-5xl">
          Analytics that{" "}
          <span className="font-serif italic font-normal text-iridescent">
            explain themselves.
          </span>
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          A neural layer sits on top of your data — forecasting, narrating, and
          flagging what matters so your team can move on signal, not noise.
        </p>
      </FadeUp>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <FadeUp key={f.title} delay={i * 0.06}>
            <div className="holo-ring group h-full p-6 transition-transform duration-300 hover:-translate-y-1.5">
              <div className="mb-4 grid size-12 place-items-center rounded-xl btn-aurora">
                <f.icon className="size-5.5 text-[#07041a]" strokeWidth={2.2} />
              </div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.body}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>

      {/* Stats band */}
      <FadeUp className="mt-16">
        <div className="holo-ring grid grid-cols-2 gap-y-8 px-6 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold text-iridescent md:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground md:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </FadeUp>
    </section>
  )
}
