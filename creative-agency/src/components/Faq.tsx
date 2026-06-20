import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-4 py-24 sm:px-6 md:py-32">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-bitcoin">/ FAQ</p>
        <h2 className="font-heading mt-4 text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.02] tracking-tight text-white">
          Questions, <span className="text-gradient-btc">answered</span>.
        </h2>
      </div>

      <Accordion
        type="single"
        collapsible
        className="mt-12 overflow-hidden rounded-card border border-bitcoin/15 bg-surface/50"
      >
        {faqs.map((f, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="border-bitcoin/10 px-5"
          >
            <AccordionTrigger className="py-5 font-heading text-base font-semibold text-white hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-sm leading-relaxed text-fg-muted">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
