import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { SectionHead } from "./SectionHead"

export function Faq() {
  return (
    <section id="faq" className="relative border-b-4 border-ink bg-void-2 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-10">
        <SectionHead kicker="Need a hint?" title="FAQ — game guide" />

        <Accordion type="single" collapsible className="mt-12 flex flex-col gap-4">
          {FAQS.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={`item-${i}`}
              className="border-4 border-ink bg-night px-5 pixel-shadow-sm last:border-b-4"
            >
              <AccordionTrigger className="py-5 font-pixel text-[11px] uppercase leading-snug text-paper hover:no-underline [&>svg]:text-coin">
                <span className="flex items-start gap-3">
                  <span className="text-coin">{String(i + 1).padStart(2, "0")}</span>
                  {item.q}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 font-terminal text-xl leading-snug text-mist">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
