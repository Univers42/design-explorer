import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-20 sm:px-8">
      <div className="text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Answers
        </span>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Questions, handled.
        </h2>
      </div>

      <Accordion type="single" collapsible className="mt-10 w-full">
        {FAQS.map((f, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="rounded-xl border border-border bg-card px-5 mb-3 last:mb-0"
          >
            <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-[0.95rem] leading-7 text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
