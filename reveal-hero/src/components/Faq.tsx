import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export default function Faq() {
  return (
    <section id="faq" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="clay-soft inline-flex px-4 py-2 text-sm font-bold text-clay-sky">
            Questions
          </span>
          <h2 className="mt-5 text-4xl text-clay-ink sm:text-5xl">
            The soft, squishy details.
          </h2>
        </div>

        <div className="clay clay-lg mt-12 p-3 sm:p-5">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-clay-violet/10 px-4 last:border-b-0"
              >
                <AccordionTrigger className="py-5 text-left font-display text-lg font-extrabold text-clay-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] font-medium leading-relaxed text-clay-muted">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
