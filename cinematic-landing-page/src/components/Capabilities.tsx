import { FEATURES } from "@/data"
import FadeUp from "./FadeUp"

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <FadeUp>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-gold glow-gold">
            Capabilities
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight text-cinema sm:text-5xl">
            A full pipeline, lit only where it matters.
          </h2>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Direct, grade, cut and deliver — every surface designed for the void
            so your subject is the only thing that emits light.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FadeUp key={f.title} delay={(i % 3) * 0.08}>
              <article className="top-sheen group relative h-full bg-surface-1 p-7 transition-colors duration-300 hover:bg-surface-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {f.tag}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-foreground transition-colors group-hover:text-gold">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
                <span className="mt-6 block h-px w-10 bg-gold/60 transition-all duration-300 group-hover:w-20 group-hover:shadow-[0_0_12px_rgba(232,195,107,0.6)]" />
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
