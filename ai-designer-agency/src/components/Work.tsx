import { ArrowUpRight } from "lucide-react"
import { WORK } from "@/data"
import { Reveal } from "./Reveal"
import { SectionHead } from "./SectionHead"

export function Work() {
  return (
    <section id="work" className="section-invert">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <SectionHead index="01" kicker="Selected Work" inverted>
          Recent
          <br />
          commissions.
        </SectionHead>

        <div className="mt-14 border-t border-white/30">
          {WORK.map((w, i) => (
            <Reveal key={w.no} delay={i * 0.05}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }}
                className="group grid grid-cols-12 items-center gap-4 border-b border-white/30 py-6 transition-none hover:bg-white hover:text-black md:py-8"
              >
                <span className="mono-label col-span-2 text-white/60 group-hover:text-black/60">
                  {w.no}
                </span>
                <span className="col-span-7 font-display text-2xl font-bold tracking-tight md:col-span-6 md:text-4xl">
                  {w.client}
                </span>
                <span className="mono-label col-span-3 hidden md:block">
                  {w.cat}
                </span>
                <span className="mono-label col-span-3 flex items-center justify-end gap-2 md:col-span-1">
                  {w.year}
                  <ArrowUpRight className="size-4 opacity-0 transition-none group-hover:opacity-100" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
