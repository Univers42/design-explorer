import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"
import { Reveal } from "./Reveal"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-28 px-3 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-10 text-center">
          <span className="text-xs font-700 uppercase tracking-[0.3em] text-clay-violet-deep">
            [ questions ]
          </span>
          <h2 className="font-display mt-4 text-4xl font-700 leading-tight text-clay-ink sm:text-5xl">
            Things founders <span className="text-gradient-clay">ask</span>
          </h2>
        </Reveal>

        <Reveal>
          <Accordion type="single" collapsible className="flex flex-col gap-4">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="clay-soft rounded-[28px] border-none px-6"
              >
                <AccordionTrigger className="py-5 text-left text-base font-700 text-clay-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm font-500 leading-relaxed text-clay-muted">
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
