import { ArrowUpRight } from "lucide-react"
import { work } from "@/data"
import { Reveal } from "./Reveal"

export function Work() {
  return (
    <section id="work" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4 border-b border-line-soft py-10 md:py-14">
          <div className="col-span-12 lg:col-span-3">
            <span className="kicker">Selected work</span>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              Each one shipped at the
              <br />
              calculated price.
            </h2>
          </div>
        </div>

        <ul>
          {work.map((w, i) => (
            <Reveal key={w.id} delay={i * 0.05}>
              <li>
                <a
                  href="#calculator"
                  onClick={(e) => {
                    e.preventDefault()
                    document
                      .querySelector("#calculator")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="group grid grid-cols-12 items-center gap-x-4 border-b border-line-soft py-7 transition-colors hover:bg-ink hover:text-paper md:py-9"
                >
                  <span className="tnum col-span-2 font-mono text-sm text-muted group-hover:text-paper/50 md:col-span-1">
                    {w.id}
                  </span>
                  <span className="col-span-7 text-2xl font-bold tracking-tight md:col-span-5 md:text-4xl">
                    {w.name}
                  </span>
                  <span className="col-span-3 text-sm text-muted group-hover:text-paper/60 md:col-span-2">
                    {w.kind}
                  </span>
                  <span className="col-span-6 mt-2 font-mono text-xs text-muted group-hover:text-paper/60 md:col-span-2 md:mt-0">
                    {w.pages}
                  </span>
                  <span className="col-span-5 mt-2 font-mono text-xs text-muted group-hover:text-paper/60 md:col-span-1 md:mt-0">
                    {w.days}
                  </span>
                  <span className="col-span-1 flex justify-end">
                    <ArrowUpRight className="size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
