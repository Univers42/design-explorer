import { process } from "@/data"
import { Reveal } from "./Reveal"

export function Process() {
  return (
    <section id="process" className="border-b border-line bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4 border-b border-paper/15 py-10 md:py-14">
          <div className="col-span-12 lg:col-span-3">
            <span className="kicker text-paper/60">Process</span>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              Four steps. One fixed
              <br />
              <span className="text-accent">number</span> all the way through.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08}>
              <article className="flex h-full flex-col gap-6 border-b border-paper/15 p-7 md:p-9 lg:[&:not(:last-child)]:border-r lg:[&:not(:last-child)]:border-paper/15">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center bg-accent text-lg font-bold text-accent-ink">
                    {p.step}
                  </span>
                  <span className="kicker text-paper/40">Step</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight">{p.title}</h3>
                <p className="text-base leading-relaxed text-paper/70">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
