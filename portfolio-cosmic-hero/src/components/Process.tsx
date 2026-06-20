import { PROCESS } from "@/data"
import { FadeUp } from "@/components/FadeUp"

export function Process() {
  return (
    <section id="process" className="bg-yellow py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeUp>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="font-sans text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-7xl">
              The
              <br />
              process.
            </h2>
            <p className="max-w-sm border-brutal bg-paper p-4 font-mono text-sm leading-relaxed shadow-brutal">
              Four moves. No theatre. From a fuzzy brief to something live, the
              path is short and the edges stay sharp.
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <FadeUp key={step.no} delay={i * 0.06}>
              <div className="flex h-full flex-col gap-4 border-brutal bg-paper p-6 shadow-brutal">
                <span className="font-sans text-6xl font-bold leading-none text-red">
                  {step.no}
                </span>
                <h3 className="font-sans text-2xl font-bold uppercase tracking-tight">
                  {step.title}
                </h3>
                <p className="font-mono text-sm leading-relaxed text-ink/75">
                  {step.body}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
