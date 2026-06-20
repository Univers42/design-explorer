import { motion } from "motion/react"
import { PROBLEMS } from "@/data"
import { Eyebrow } from "./Shapes"
import { cn } from "@/lib/utils"

const BG: Record<string, string> = {
  red: "bg-red text-cream",
  blue: "bg-blue text-cream",
  yellow: "bg-yellow text-ink",
}

export function Problem() {
  return (
    <section id="problem" className="border-b-2 border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-5">
          <Eyebrow color="red">The Problem</Eyebrow>
          <h2 className="max-w-4xl font-display text-[clamp(2.2rem,6vw,4.5rem)] font-black uppercase leading-[0.9]">
            The factory floor is a{" "}
            <span className="bg-red px-2 text-cream">black box</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROBLEMS.map((p, i) => (
            <motion.article
              key={p.no}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col border-2 border-ink bg-cream shadow-hard"
            >
              <div
                className={cn(
                  "flex items-center justify-between border-b-2 border-ink px-5 py-4",
                  BG[p.color]
                )}
              >
                <span className="font-mono text-sm font-bold uppercase tracking-widest">
                  Problem
                </span>
                <span className="font-display text-4xl font-black leading-none">
                  {p.no}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-black uppercase leading-tight">
                  {p.title}
                </h3>
                <p className="mt-3 font-body text-[15px] leading-relaxed text-ink/75">
                  {p.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
