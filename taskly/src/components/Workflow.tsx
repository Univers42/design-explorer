import { steps } from "@/data"
import { Reveal } from "./Reveal"
import { ArrowRight } from "lucide-react"

export function Workflow() {
  return (
    <section id="workflow" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="nm-inset-sm inline-block rounded-full px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.15em] text-mint">
            Workflow
          </span>
          <h2 className="mt-5 text-[clamp(2rem,4.5vw,3rem)] font-extrabold text-ink">
            From scattered to shipped in three steps
          </h2>
        </Reveal>

        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.1}>
              <div className="nm-raised relative h-full rounded-[28px] p-7">
                <span className="nm-inset grid size-16 place-items-center rounded-2xl text-[22px] font-extrabold text-accent">
                  {s.no}
                </span>
                <h3 className="mt-6 text-[20px] font-extrabold text-ink">{s.title}</h3>
                <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-ink-soft">
                  {s.body}
                </p>
                {i < steps.length - 1 && (
                  <span className="nm-disc absolute -right-3 top-1/2 z-10 hidden size-9 -translate-y-1/2 place-items-center rounded-full md:grid">
                    <ArrowRight className="size-4 text-ink-faint" />
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
