import { ArrowUpRight } from "lucide-react"
import { Reveal } from "./Reveal"
import { SplitText } from "./SplitText"
import { WORK } from "@/data"

export function Work() {
  return (
    <section id="work" className="relative border-t border-line bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="kicker text-accent">Selected work</span>
            <h2 className="section-title mt-4">
              <SplitText text="THE REEL" />
            </h2>
          </div>
          <Reveal className="max-w-sm">
            <p className="font-body text-paper-dim">
              Four recent commissions where a single typographic idea carried the whole story.
              Hover a row to feel it move.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 border-t border-line">
          {WORK.map((w, i) => (
            <Reveal as="li" key={w.client} delay={i * 60}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="group grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-7 transition-colors hover:bg-ink-2 md:gap-8 md:py-10"
              >
                <span className="font-mono text-xs text-paper-dim md:text-sm">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <div className="overflow-hidden">
                    <h3
                      className="font-display text-2xl font-bold uppercase leading-none tracking-tight transition-transform duration-300 group-hover:translate-x-2 md:text-5xl"
                      style={{ color: "var(--color-paper)" }}
                    >
                      <span className="transition-colors duration-300 group-hover:[color:var(--hue)]" style={{ ["--hue" as any]: w.hue }}>
                        {w.client}
                      </span>
                    </h3>
                  </div>
                  <span className="label mt-2 block">{w.kind}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden font-mono text-sm text-paper-dim sm:block">{w.year}</span>
                  <ArrowUpRight
                    size={28}
                    className="shrink-0 text-paper transition-all duration-300 group-hover:rotate-45"
                    style={{ color: "var(--color-paper)" }}
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
