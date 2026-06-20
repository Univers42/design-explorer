import { ArrowUpRight } from "lucide-react"
import { PROJECTS } from "@/data"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

const colorMap: Record<string, string> = {
  red: "bg-red text-paper",
  blue: "bg-blue text-paper",
  yellow: "bg-yellow text-ink",
  magenta: "bg-magenta text-ink",
}

export function Work() {
  return (
    <section id="work" className="bg-ink py-16 text-paper md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeUp>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="font-sans text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-7xl">
              Selected
              <br />
              <span className="text-outline-paper">work.</span>
            </h2>
            <span className="label-mono inline-block w-fit border-2 border-paper bg-paper px-2 py-1 text-ink">
              04 / 120+ shipped
            </span>
          </div>
        </FadeUp>

        <div className="border-[3px] border-paper">
          {PROJECTS.map((p, i) => (
            <FadeUp key={p.no} delay={i * 0.05}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }}
                className={cn(
                  "group grid cursor-pointer grid-cols-12 items-center gap-3 px-4 py-6 md:px-8 md:py-8",
                  i !== 0 && "border-t-[3px] border-paper",
                  "hover:bg-paper hover:text-ink"
                )}
              >
                <span className="col-span-2 font-mono text-sm font-bold md:text-base">
                  {p.no}
                </span>
                <span className="col-span-7 md:col-span-6">
                  <span className="block font-sans text-2xl font-bold uppercase leading-none tracking-tight md:text-5xl">
                    {p.title}
                  </span>
                  <span className="mt-2 block font-mono text-xs uppercase tracking-wide opacity-70">
                    {p.client} — {p.cat}
                  </span>
                </span>
                <span
                  className={cn(
                    "col-span-2 hidden w-fit px-2 py-1 font-mono text-xs font-bold uppercase md:col-span-3 md:inline-block",
                    colorMap[p.color]
                  )}
                >
                  {p.year}
                </span>
                <span className="col-span-1 flex justify-end">
                  <ArrowUpRight className="size-7 transition-none group-hover:rotate-45 md:size-9" />
                </span>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
