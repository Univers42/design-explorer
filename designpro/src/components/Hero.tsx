import { ArrowRight } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import PaperVideoBg from "./PaperVideoBg"
import InkText from "./InkText"

export default function Hero() {
  const reduced = useReducedMotion()
  const issueDate = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })

  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      <PaperVideoBg />

      {/* masthead top rule — newspaper banner */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="h-20" /> {/* nav spacer */}

        <div className="flex items-center justify-between border-y-2 border-ink py-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-pencil sm:text-xs">
          <span>Vol. XII — The Studio Edition</span>
          <span className="hidden sm:inline">Ink on Paper · Made to be read</span>
          <span>{issueDate}</span>
        </div>
      </div>

      {/* top split paragraphs (spec: left mission / right counter) */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-6 px-5 pt-8 sm:px-8 lg:grid-cols-2 lg:gap-12">
        <p className="page-in max-w-lg border-l-2 border-ink pl-4 font-body text-[0.95rem] leading-relaxed text-ink-2 sm:text-base">
          We deliver transformative programs that empower emerging product
          designers with cutting-edge expertise and the vision to thrive
          globally.
        </p>
        <div className="page-in flex items-start justify-start lg:justify-end">
          <p className="font-display text-right text-xl italic text-ink sm:text-2xl">
            8000+ talented designers
            <br />
            <span className="not-italic">launched into the field.</span>
          </p>
        </div>
      </div>

      {/* the showpiece headline */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
        <span className="label inline-block border border-ink bg-paper px-2.5 py-1">
          ● Seats for next program opening soon
        </span>

        <h1 className="mt-6 font-display font-medium leading-[0.86] tracking-tighter text-ink">
          <span className="block text-5xl sm:text-7xl lg:text-8xl xl:text-[8.5rem]">
            Become a
          </span>
          <span className="mt-1 block text-5xl sm:text-7xl lg:text-8xl xl:text-[8.5rem]">
            <span className={reduced ? "" : "caret"}>
              <InkText>Product Leader.</InkText>
            </span>
          </span>
        </h1>

        {/* CTA + footnote row */}
        <div className="mt-9 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <motion.a
            href="#apply"
            whileTap={{ x: 2, y: 2 }}
            className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-widest text-paper transition-none hover:bg-stamp md:px-8 md:py-4"
          >
            Apply for next enrollment
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
          </motion.a>

          <p className="max-w-xs font-body text-sm italic text-pencil">
            A 16-week, cohort-based studio. Printed brief, real critique, no
            screens-on-mute.
          </p>
        </div>

        {/* bottom ledger strip */}
        <div className="mt-14 grid grid-cols-2 gap-px border border-ink bg-ink text-paper sm:grid-cols-4">
          {[
            ["16", "weeks / cohort"],
            ["1:6", "mentor ratio"],
            ["92%", "placement rate"],
            ["40+", "hiring partners"],
          ].map(([n, l]) => (
            <div key={l} className="bg-paper px-4 py-4 text-ink">
              <div className="font-display text-3xl font-semibold leading-none sm:text-4xl">
                {n}
              </div>
              <div className="label mt-2">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
