import { FEATURES } from "@/data"
import { Reveal } from "./Reveal"

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1200px] px-5 py-28 sm:px-8 sm:py-40">
      <Reveal>
        <p className="label-kicker text-ink-soft/55">What's inside</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="type-giant mt-6 max-w-[16ch]">
          Everything HR.{" "}
          <span className="serif-italic" style={{ fontSize: "1.15em" }}>
            Nothing
          </span>{" "}
          else.
        </h2>
      </Reveal>

      <div className="mt-20 grid grid-cols-1 border-t border-line md:grid-cols-2">
        {FEATURES.map((f, i) => (
          <Reveal key={f.no} delay={i * 0.06}>
            <article
              className="group flex h-full flex-col gap-6 border-b border-line px-2 py-12 transition-colors duration-300 hover:bg-paper-2 md:px-10 md:[&:nth-child(odd)]:border-r"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-sm text-ink-soft/40">{f.no}</span>
                <span className="h-px w-12 origin-right scale-x-0 bg-ink transition-transform duration-500 group-hover:scale-x-100" />
              </div>
              <h3 className="text-[clamp(1.75rem,3.4vw,2.6rem)] font-medium leading-[1.02]">
                {f.title}{" "}
                <span className="serif-italic" style={{ fontSize: "1.1em" }}>
                  {f.serif}
                </span>
              </h3>
              <p className="max-w-[42ch] text-[1.02rem] leading-relaxed text-ink-soft/75">
                {f.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
