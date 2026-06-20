import { FAQS } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "./Reveal"
import { SectionHead } from "./SectionHead"

export function Faq() {
  return (
    <section id="faq" className="bg-neutral-100">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <SectionHead index="05" kicker="Questions">
          Frequently
          <br />
          asked.
        </SectionHead>

        <Reveal>
          <div className="mt-12 border-t border-black">
            <Accordion type="single" collapsible defaultValue="item-0">
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
