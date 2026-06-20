import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-5 py-24 sm:py-32">
      <div className="reveal text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Pre-Flight Checklist
        </span>
        <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-cinema sm:text-5xl">
          Questions before liftoff
        </h2>
      </div>

      <div className="reveal mt-12">
        <Accordion type="single" collapsible defaultValue="item-0">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
