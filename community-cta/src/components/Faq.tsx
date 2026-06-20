import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <div className="reveal text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          FAQ
        </p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-hero sm:text-5xl">
          Good questions, straight answers.
        </h2>
      </div>

      <div className="reveal mt-10 rounded-3xl border border-border bg-card p-2 sm:p-4">
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="px-3">
              <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline sm:text-lg">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
