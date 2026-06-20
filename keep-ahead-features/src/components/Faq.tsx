import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"
import { FadeUp } from "./FadeUp"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-5 py-24 sm:py-32">
      <FadeUp className="mb-12 text-center">
        <p className="mb-3 text-sm font-600 uppercase tracking-[0.2em] text-aurora-cyan">
          FAQ
        </p>
        <h2 className="text-3xl font-700 leading-tight sm:text-5xl">
          Questions, <span className="aurora-text">answered</span>
        </h2>
      </FadeUp>

      <FadeUp delay={0.1}>
        <Accordion
          type="single"
          collapsible
          className="rounded-card aurora-glass px-5 py-2"
          defaultValue="item-0"
        >
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="border-white/10"
            >
              <AccordionTrigger className="py-5 text-left font-display text-base font-600 text-fg hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-fg-muted">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </FadeUp>
    </section>
  )
}
