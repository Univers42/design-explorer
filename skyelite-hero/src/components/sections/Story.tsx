import { motion } from "motion/react"
import { X, Check, Plane } from "lucide-react"
import { PROBLEM_SOLUTIONS, STEPS } from "@/data"
import { SectionHeading } from "@/components/SectionHeading"

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-surface-alt py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="floaty pointer-events-none absolute -right-16 top-16 hidden text-sky/10 lg:block"
      >
        <Plane className="h-72 w-72 -rotate-12" strokeWidth={0.6} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading
          align="left"
          eyebrow="The SkyElite story"
          title={
            <>
              Private aviation had a trust problem.{" "}
              <span className="text-sky">We fixed it.</span>
            </>
          }
          subtitle="Charter used to mean opaque pricing, locked-up deposits and a phone call for everything. We rebuilt the whole experience around the flyer."
        />

        {/* Problem → Solution pairs (Feature-Rich Showcase signature). */}
        <div className="mt-14 grid gap-5">
          {PROBLEM_SOLUTIONS.map((ps, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="grid items-stretch gap-4 md:grid-cols-2"
            >
              <div className="flex items-start gap-4 rounded-2xl border border-hairline bg-white/70 p-6">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-red-50 text-red-500">
                  <X className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-red-400">
                    The old way
                  </div>
                  <p className="mt-1 text-[0.95rem] text-ink-soft">{ps.problem}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-sky/25 bg-white p-6 shadow-[0_10px_30px_rgba(37,99,235,0.08)]">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky-soft text-sky">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-sky">
                    The SkyElite way
                  </div>
                  <p className="mt-1 text-[0.95rem] font-medium text-ink">
                    {ps.solution}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Three-step walkthrough */}
        <div className="mt-20">
          <h3 className="text-center text-2xl font-semibold tracking-tight text-ink">
            Booked in three steps
          </h3>
          <div className="relative mt-12 grid gap-8 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-sky/30 to-transparent md:block" />
            {STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-sky/20 bg-white text-sky shadow-[0_8px_24px_rgba(37,99,235,0.14)]">
                  <s.icon className="h-6 w-6" />
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-ink text-[0.7rem] font-bold text-white">
                    {i + 1}
                  </span>
                </div>
                <h4 className="mt-5 text-lg font-semibold text-ink">{s.title}</h4>
                <p className="mx-auto mt-2 max-w-xs text-sm text-ink-soft">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
