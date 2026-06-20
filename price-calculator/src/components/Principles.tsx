import { principles } from "@/data"
import { Reveal } from "./Reveal"

export function Principles() {
  return (
    <section id="principles" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4 border-b border-line-soft py-10 md:py-14">
          <div className="col-span-12 lg:col-span-3">
            <span className="kicker">Principles</span>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              Pricing that behaves like a&nbsp;<span className="text-accent">system</span>,
              not a&nbsp;negotiation.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.index} delay={i * 0.06}>
              <article className="flex h-full flex-col gap-4 border-b border-line-soft p-7 md:p-10 md:[&:nth-child(odd)]:border-r">
                <span className="kicker text-accent">{p.index}</span>
                <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                  {p.title}
                </h3>
                <p className="max-w-md text-base leading-relaxed text-muted">
                  {p.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
