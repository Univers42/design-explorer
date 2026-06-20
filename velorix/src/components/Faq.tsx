import { Reveal } from "./Reveal"
import { FAQS } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-4 py-24 sm:px-6 sm:py-32">
      <Reveal>
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400">
            Questions
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-steel-100 sm:text-5xl">
            What investors <span className="gold-text">ask first</span>
          </h2>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="panel-3d mt-12 rounded-3xl px-6 py-2 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-steel-300/10"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-steel-100 hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-steel-300">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Reveal>
    </section>
  )
}
