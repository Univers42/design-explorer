import { motion } from "motion/react"
import { ArrowDownRight, Star } from "lucide-react"
import { MASTHEAD, FACTS } from "@/data"

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto w-[92%] max-w-[1320px] pt-10 pb-6 md:pt-14">
        {/* Front-page nameplate */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-end justify-between gap-4 border-b-[3px] border-ink pb-3"
        >
          <span className="label-mono hidden text-ink-faint sm:block">
            {MASTHEAD.edition}
          </span>
          <h1
            className="font-serif leading-[0.84] tracking-[-0.03em] text-ink text-center"
            style={{ fontWeight: 700, fontSize: "clamp(2.6rem, 10vw, 8rem)" }}
          >
            {MASTHEAD.name}
          </h1>
          <span className="label-mono hidden text-ink-faint sm:block">
            {MASTHEAD.issue}
          </span>
        </motion.div>

        {/* Thin dateline strip under nameplate */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease }}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-rule py-2"
        >
          <span className="label-mono text-ink-faint">{MASTHEAD.tagline}</span>
          <span className="label-mono flex items-center gap-1.5 text-vermillion">
            <Star className="size-3 fill-vermillion" /> Special Feature Issue
          </span>
        </motion.div>

        {/* Asymmetric cover grid: 7 / 5 */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 pt-8 md:pt-12 lg:grid-cols-12">
          {/* Lead story */}
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease }}
              className="label-mono inline-flex items-center gap-2 text-vermillion"
            >
              <span className="size-2 rounded-full bg-vermillion" /> The Benefit
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease }}
              className="mt-4 font-serif tracking-[-0.025em] text-ink text-balance"
              style={{ fontWeight: 600, fontSize: "clamp(2.1rem, 6vw, 5rem)", lineHeight: 0.98 }}
            >
              Explore the{" "}
              <span className="italic text-vermillion">flexible</span> shape of
              everyday performance.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease }}
              className="dropcap mt-7 max-w-[46ch] font-sans text-[1.08rem] leading-[1.62] text-ink-soft"
            >
              Smart features designed to move with you — fast, flexible, and
              built for everyday action. We took a feature list and set it like a
              magazine: bylined columns, a grid that breathes, and a single red
              line of intent running through every page.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => go("#features")}
                className="group inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-ink px-6 py-3 label-mono text-paper transition-colors hover:bg-vermillion hover:border-vermillion focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                Read the feature
                <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
              <button
                onClick={() => go("#plans")}
                className="cursor-pointer border-2 border-ink bg-transparent px-6 py-3 label-mono text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                See the plans
              </button>
            </motion.div>

            <p className="label-mono mt-6 text-ink-faint">
              By the Features Desk · Reported across {FACTS[1].value} editions
            </p>
          </div>

          {/* Sidebar: pull quote + stats ledger */}
          <motion.aside
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease }}
            className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10"
          >
            <figure className="border-y-[3px] border-ink py-6">
              <blockquote className="pull-quote text-[1.55rem] leading-[1.16] text-ink">
                “Built to connect — with people, purpose, and the momentum that
                moves you forward.”
              </blockquote>
              <figcaption className="label-mono mt-4 text-ink-faint">
                — From the Connections column
              </figcaption>
            </figure>

            {/* Stat ledger */}
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-rule bg-rule">
              {FACTS.map((f) => (
                <div key={f.label} className="bg-paper px-5 py-6">
                  <dt className="label-mono text-ink-faint">{f.label}</dt>
                  <dd
                    className="tnum mt-1 font-serif text-4xl tracking-[-0.02em] text-ink"
                    style={{ fontWeight: 700 }}
                  >
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 font-sans text-sm leading-relaxed text-ink-faint">
              <span className="font-mono text-vermillion">EST — {FACTS[0].value}.</span>{" "}
              A comprehensive collection, tailored for maximum performance and
              everyday agility.
            </p>
          </motion.aside>
        </div>
      </div>

      {/* Marquee divider ticker */}
      <div className="overflow-hidden border-y-[3px] border-ink bg-ink">
        <div className="animate-marquee flex w-max items-center gap-10 py-2.5 text-paper">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-10">
              {[
                "FAST BY DEFAULT",
                "QUIETLY SECURE",
                "STACKS TO FIT",
                "PRECISION PLAY",
                "ALWAYS ORIENTED",
                "FINISHED WITH CARE",
              ].map((t) => (
                <span key={t + dup} className="label-mono flex items-center gap-10 text-paper">
                  {t}
                  <Star className="size-3 fill-vermillion text-vermillion" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
