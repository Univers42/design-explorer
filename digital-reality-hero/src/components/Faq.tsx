import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="soft-chip inline-flex px-4 py-2 text-sm font-semibold text-ink-soft">
            Questions
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Soft answers.
          </h2>
        </div>

        <div className="mt-10 soft-raised p-3 sm:p-5" style={{ borderRadius: "1.75rem" }}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="my-2 overflow-hidden rounded-2xl border-none soft-sunken px-5"
              >
                <AccordionTrigger className="py-5 font-display text-base font-extrabold text-ink hover:no-underline sm:text-lg">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-ink-soft">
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
