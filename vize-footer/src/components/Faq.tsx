import { FAQS } from "@/data"
import { FadeUp } from "@/components/FadeUp"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <FadeUp className="text-center">
          <span className="neu-inset-sm inline-flex rounded-full px-4 py-2 text-[13px] font-semibold text-ink-soft">
            FAQ
          </span>
          <h2 className="mt-5 text-balance text-[34px] font-extrabold tracking-tight text-ink sm:text-[44px]">
            Good questions, soft answers.
          </h2>
        </FadeUp>

        <FadeUp delay={0.1} className="mt-12">
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="space-y-4"
          >
            {FAQS.map((item, i) => (
              <AccordionItem key={item.q} value={`item-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
