import { FadeUp } from "./FadeUp"
import { AuroraBackground } from "./AuroraBackground"
import { showcase } from "@/data"

export function Showcase() {
  return (
    <section id="showcase" className="relative overflow-hidden py-24">
      <AuroraBackground blobs={false} className="opacity-60" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-iridescent">
            The showcase
          </p>
          <h2 className="glow-text text-4xl font-medium tracking-[-1px] md:text-5xl">
            Dashboards that feel{" "}
            <span className="font-serif italic font-normal text-iridescent">
              alive.
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every view is a flowing gradient mesh — color encodes momentum, so a
            healthy trend literally glows brighter.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {showcase.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.08}>
              <div className="holo-ring h-full overflow-hidden">
                {/* aurora canvas header */}
                <div className="relative h-44 overflow-hidden">
                  <div
                    className="aurora-mesh"
                    style={{ inset: "-30%", filter: "saturate(1.4) blur(28px)" }}
                  />
                  <div className="absolute inset-0 grain opacity-30" />
                  <span className="absolute left-4 top-4 rounded-full bg-bg/60 px-3 py-1 text-xs font-medium backdrop-blur-md">
                    {s.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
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
