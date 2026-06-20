import { motion } from "motion/react"
import { FAQS } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const ease = [0.22, 1, 0.36, 1] as const

export function Faq() {
  return (
    <section id="faq" className="mx-auto w-full max-w-3xl px-3 py-10 md:px-5 md:py-20">
      <div className="mb-8 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-neon-magenta neon-text-magenta">
          // FAQ.LOG
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold uppercase text-ink md:text-4xl">
          Protocol Intel
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.55, ease }}
        className="border border-border-neon bg-panel/40 px-5 chamfer md:px-8"
      >
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-border-neon"
            >
              <AccordionTrigger className="py-5 text-left font-display text-sm font-bold uppercase tracking-wide text-ink hover:no-underline hover:text-neon-cyan md:text-base">
                <span className="mr-3 font-mono text-xs text-neon-cyan">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 font-mono text-xs leading-relaxed text-ink-dim md:text-sm">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </section>
  )
}
