import { Reveal } from "@/components/Reveal"
import { features } from "@/data"

/* Color-blocking is the whole hierarchy here: each card is a solid
   color block with a hard ink border, a flat icon tile, no shadow. */
export function Features() {
  return (
    <section id="features" className="rule-t bg-sand px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="chip">Why Coinflat</span>
          <h2 className="mt-4 max-w-2xl text-4xl sm:text-5xl">
            Flat design, flat fees, fat returns.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.07}>
              <div
                className="flex h-full flex-col rounded-[4px] border-2 border-ink p-6 flat-transition hover:-translate-y-1"
                style={{ background: f.bg, color: f.fg }}
              >
                <span className="flex size-12 items-center justify-center rounded-[4px] border-2 border-ink bg-paper text-ink">
                  <f.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-2xl" style={{ color: f.fg }}>
                  {f.title}
                </h3>
                <p
                  className="mt-2 text-[0.97rem] font-medium leading-relaxed"
                  style={{ color: f.fg, opacity: 0.9 }}
                >
                  {f.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
