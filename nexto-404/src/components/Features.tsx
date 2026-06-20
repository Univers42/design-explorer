import { Reveal } from "./Reveal"
import { features } from "@/data"

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-5 py-20 sm:px-10">
      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <div className="mb-14 text-center">
            <Eyebrow>Solutions</Eyebrow>
            <h2 className="mt-4 text-[clamp(28px,4vw,42px)] font-medium tracking-[-1px] text-ink">
              Soft landings for every dead end
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] text-ink-soft">
              Nexto turns the harshest moment on your site into something tactile, calm and
              genuinely helpful.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <article className="neu-raised neu-press group h-full cursor-default rounded-soft p-7">
                <div className="neu-inset mb-5 grid h-14 w-14 place-items-center rounded-2xl">
                  <f.icon className="h-6 w-6 text-violet-deep" />
                </div>
                <h3 className="mb-2 text-lg font-semibold tracking-tight text-ink">{f.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Eyebrow({ children }: { children: string }) {
  return (
    <span className="neu-inset-sm inline-flex items-center rounded-pill px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-violet-deep uppercase">
      {children}
    </span>
  )
}
