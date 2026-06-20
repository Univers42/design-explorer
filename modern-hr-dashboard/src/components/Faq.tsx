import { FAQS } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="relative px-4 sm:px-6 py-24">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="inline-flex clay rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-ink-soft">
            FAQ
          </span>
          <h2 className="mt-5 text-balance text-4xl sm:text-5xl font-black tracking-tight text-ink">
            Questions, gently answered
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Everything you want to know about a UI you can feel.
          </p>
        </div>

        <div className="clay rounded-[2.25rem] p-3 sm:p-5">
          <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-mist/15 px-3 last:border-b-0"
              >
                <AccordionTrigger className="py-5 text-left text-base font-extrabold text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-ink-soft">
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
