import { ShieldPlus } from "lucide-react"
import { AnimatedText } from "./AnimatedText"
import { Reveal } from "./Reveal"

export function Shield() {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-20">
      <Reveal>
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] soft-raised px-7 py-14 md:grid-cols-2 md:px-14 md:py-20">
          <div>
            <span className="soft-inset mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-soft-blue">
              <ShieldPlus className="size-4" strokeWidth={2.25} />
              Preventive by design
            </span>
            <h2 className="font-serif text-3xl font-bold leading-[1.05] text-ink md:text-5xl lg:text-6xl">
              <AnimatedText text="Your proactive shield against disease" />
            </h2>
          </div>
          <div className="md:flex md:justify-end">
            <p className="max-w-sm text-base leading-relaxed text-ink-soft md:text-right md:text-lg">
              <AnimatedText
                text="We blend smart technology & clinical wisdom to provide tailored, preventive, & insight-rich medicine for tomorrow."
                delayStart={0.3}
              />
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
