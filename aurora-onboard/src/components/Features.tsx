import { FadeUp } from "./FadeUp"
import { FEATURES } from "@/data"

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <FadeUp className="mx-auto mb-14 max-w-2xl text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-y2k-cyan glow-cyan">
          // the kit
        </span>
        <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          <span className="text-chrome">Everything</span>{" "}
          <span className="text-iris">in the box</span>
        </h2>
        <p className="mt-4 text-y2k-lilac/80">
          A loaded cartridge of tools so your space ships fast and looks unreal.
        </p>
      </FadeUp>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <FadeUp key={f.title} delay={i * 0.06}>
            <article className="card-holo group h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1.5">
              <div
                className="mb-5 grid size-12 place-items-center rounded-xl"
                style={{
                  background: `linear-gradient(180deg, ${f.tint}cc, ${f.tint}55)`,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.7), 0 6px 18px ${f.tint}55`,
                }}
              >
                <f.icon className="size-6 text-white drop-shadow" />
              </div>
              <h3 className="font-display text-lg font-bold tracking-wide text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-y2k-lilac/75">{f.body}</p>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
