import { ArrowUpRight } from "lucide-react"
import { SHOWCASE } from "@/data"
import { FadeUp } from "@/components/FadeUp"

/* Soft gradient tints sit inside an inset well so art reads as "framed clay". */
const TINTS = [
  "linear-gradient(145deg,#c9d4ff,#aeb7ff)",
  "linear-gradient(145deg,#ffd9e6,#ffc0d4)",
  "linear-gradient(145deg,#cdeede,#aee0cf)",
  "linear-gradient(145deg,#ffe6c2,#ffd29e)",
]

export function Showcase() {
  return (
    <section id="showcase" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="neu-inset-sm inline-flex rounded-full px-4 py-2 text-[13px] font-semibold text-ink-soft">
              Made with Vize
            </span>
            <h2 className="mt-5 text-balance text-[34px] font-extrabold tracking-tight text-ink sm:text-[44px]">
              Quietly beautiful work, start to ship.
            </h2>
          </div>
          <p className="max-w-xs text-[15px] leading-relaxed text-ink-soft">
            A peek at studios who traded loud chrome for a surface that gets out
            of the way.
          </p>
        </FadeUp>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SHOWCASE.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.06}>
              <article className="neu group cursor-pointer rounded-[32px] p-4 transition-transform duration-300 hover:-translate-y-1">
                <div
                  className="neu-inset relative flex h-56 items-end overflow-hidden rounded-[24px] p-5"
                >
                  <div
                    aria-hidden
                    className="absolute inset-6 rounded-3xl opacity-90 blur-[1px]"
                    style={{ background: TINTS[i % TINTS.length] }}
                  />
                  <span className="neu-coin relative z-10 rounded-full px-3 py-1.5 text-[12px] font-bold text-accent">
                    {item.tag}
                  </span>
                </div>
                <div className="flex items-center justify-between px-2 py-4">
                  <div>
                    <h3 className="text-[17px] font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-ink-faint">{item.meta}</p>
                  </div>
                  <span className="neu-coin flex size-11 items-center justify-center rounded-2xl text-accent transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
