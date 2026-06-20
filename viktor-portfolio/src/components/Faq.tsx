import { Reveal } from "@/components/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <span className="eyebrow text-accent">FAQ</span>
          <h2 className="display mt-3 text-3xl font-extrabold sm:text-4xl">
            Questions, answered
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need before booking your free audit.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="card-surface divide-y divide-border overflow-hidden"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-b-0 px-6"
              >
                <AccordionTrigger className="text-base font-semibold hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[0.95rem] leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
