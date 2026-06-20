import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Reveal } from "./Reveal"
import { SplitText } from "./SplitText"
import { FAQ } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative border-t border-line bg-ink py-24 md:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="kicker text-accent">Answers</span>
          <h2 className="section-title mt-4">
            <SplitText text="FAQ" />
          </h2>
          <Reveal>
            <p className="mt-5 max-w-sm font-body text-paper-dim">
              Still curious? The studio inbox is always open — we reply in a day, in motion or otherwise.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <Accordion type="single" collapsible className="border-t border-line">
            {FAQ.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-line">
                <AccordionTrigger className="py-6 font-display text-lg font-bold uppercase tracking-tight text-paper hover:no-underline data-[state=open]:text-accent md:text-xl">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 font-body text-base text-paper-dim">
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
