import { FEATURES } from "@/data"
import { FadeUp } from "@/components/FadeUp"

export function Features() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-16">
      <div className="mb-14 max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          // Capabilities
        </span>
        <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-foreground md:text-5xl">
          A full{" "}
          <span className="rgb-split text-foreground">defense stack</span>, not a
          camera feed.
        </h2>
        <p className="mt-4 max-w-xl font-mono text-sm text-muted-foreground">
          Sentinel fuses vision, sensors and policy into one autonomous grid
          that watches, decides and defends without waiting on a human.
        </p>
      </div>

      <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <FadeUp
            key={f.title}
            delay={0.05 * i}
            className="group relative bg-card p-8 transition-colors hover:bg-secondary/50"
          >
            <f.icon className="aberrate-hover size-8 text-primary" />
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              {f.title}
            </h3>
            <p className="mt-2 font-mono text-[13px] leading-relaxed text-muted-foreground">
              {f.body}
            </p>
            <span className="pointer-events-none absolute right-5 top-5 font-mono text-xs text-border transition-colors group-hover:text-primary">
              0{i + 1}
            </span>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
