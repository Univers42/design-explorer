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
    <section id="faq" className="relative border-t border-white/10 py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 text-xs tracking-[0.4em] text-brass uppercase">
            <span className="h-px w-10 bg-brass/60" />
            Questions
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-balance text-bone">
            Before you commission.
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-bone/60">
            Still unsure? Write to the studio directly and we will answer within
            two working days.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="w-full"
          >
            {FAQS.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`item-${i}`}
                className="border-white/10"
              >
                <AccordionTrigger className="py-6 text-left font-display text-lg text-bone hover:no-underline sm:text-xl">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-bone/65">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
