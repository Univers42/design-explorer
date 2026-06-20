import { motion } from "motion/react"
import { ArrowRight, Sparkles, TrendingUp, Bot, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const go = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })

const logos = [
  "NORTHWIND",
  "ACME CO.",
  "PIXELDYNE",
  "HOOLI",
  "VERTEX",
  "SOYLENT",
  "INITECH",
  "UMBRELLA",
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-3 pt-10 sm:px-5 sm:pt-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* left: copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="nb-tag"
            >
              <Sparkles className="size-3.5" strokeWidth={3} />
              AI sales co-pilot
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-5 text-5xl leading-[0.92] sm:text-6xl lg:text-7xl"
            >
              Smarter sales <br />
              automation,{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-pop-yellow px-2 outline outline-[3px] outline-ink">
                  powered
                </span>
              </span>{" "}
              by AI.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-6 max-w-md text-lg font-500 leading-relaxed text-ink/80"
            >
              Kresna does the boring half of selling — enrichment, sequencing,
              follow-ups and forecasting — so your reps spend their day closing,
              not copy-pasting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button size="lg" variant="blue" onClick={() => go("#contact")}>
                Start free trial
                <ArrowRight className="size-5" strokeWidth={3} />
              </Button>
              <Button size="lg" variant="white" onClick={() => go("#workflow")}>
                See how it works
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-600"
            >
              {["No credit card", "14-day trial", "Cancel anytime"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-pop-blue" strokeWidth={3} />
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          {/* right: brutal dashboard mock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* floating sticker */}
            <div className="absolute -left-3 -top-5 z-20 -rotate-6 border-[3px] border-ink bg-pop-red px-3 py-1.5 text-sm font-700 text-white shadow-[4px_4px_0_0_#0e1014] sm:-left-5">
              +38% reply rate
            </div>

            <div className="nb-border-thick bg-paper-2 p-4 shadow-[10px_10px_0_0_#0e1014]">
              {/* mock window bar */}
              <div className="mb-4 flex items-center gap-2 border-b-[3px] border-ink pb-3">
                <span className="size-3.5 rounded-full border-2 border-ink bg-pop-red" />
                <span className="size-3.5 rounded-full border-2 border-ink bg-pop-yellow" />
                <span className="size-3.5 rounded-full border-2 border-ink bg-pop-cyan" />
                <span className="mono ml-2 text-xs font-700 text-ink/70">
                  pipeline.kresna.ai
                </span>
              </div>

              {/* stat row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="border-[3px] border-ink bg-pop-cyan p-3">
                  <div className="flex items-center justify-between">
                    <span className="mono text-xs font-700 uppercase">Pipeline</span>
                    <TrendingUp className="size-4" strokeWidth={3} />
                  </div>
                  <div className="mt-1 text-3xl font-700">$1.4M</div>
                </div>
                <div className="border-[3px] border-ink bg-pop-lilac p-3">
                  <div className="flex items-center justify-between">
                    <span className="mono text-xs font-700 uppercase">Auto-sent</span>
                    <Bot className="size-4" strokeWidth={3} />
                  </div>
                  <div className="mt-1 text-3xl font-700">12,904</div>
                </div>
              </div>

              {/* fake task list */}
              <div className="mt-3 space-y-2">
                {[
                  { t: "Enrich 240 new leads", c: "bg-pop-yellow", done: true },
                  { t: "Draft follow-ups (AI)", c: "bg-white", done: true },
                  { t: "Score & route to reps", c: "bg-white", done: false },
                ].map((r) => (
                  <div
                    key={r.t}
                    className={`flex items-center gap-3 border-[3px] border-ink ${r.c} px-3 py-2.5`}
                  >
                    <span
                      className={`grid size-5 shrink-0 place-items-center border-2 border-ink ${
                        r.done ? "bg-pop-blue text-white" : "bg-white"
                      }`}
                    >
                      {r.done && <CheckCircle2 className="size-3.5" strokeWidth={3} />}
                    </span>
                    <span className="text-sm font-600">{r.t}</span>
                  </div>
                ))}
              </div>

              {/* bar chart */}
              <div className="mt-3 flex items-end gap-1.5 border-[3px] border-ink bg-white p-3">
                {[40, 58, 47, 72, 61, 85, 96].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.06 }}
                    className="flex-1 border-2 border-ink bg-pop-blue"
                    style={{ minHeight: 6 }}
                  />
                ))}
              </div>
            </div>

            {/* corner sticker */}
            <div className="nb-float absolute -bottom-6 -right-3 z-20 grid size-16 place-items-center border-[3px] border-ink bg-pop-yellow text-center text-xs font-700 leading-none shadow-[4px_4px_0_0_#0e1014] sm:-right-6">
              24/7
              <br />
              <span className="hand text-base">on it</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* logo marquee */}
      <div className="mt-16 border-y-[3px] border-ink bg-ink py-3 sm:mt-20">
        <div className="nb-marquee gap-12 px-6">
          {[...logos, ...logos].map((l, i) => (
            <span
              key={i}
              className="mono shrink-0 text-sm font-700 tracking-widest text-pop-yellow"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
