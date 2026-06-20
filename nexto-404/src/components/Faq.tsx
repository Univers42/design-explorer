import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "./Reveal"
import { Eyebrow } from "./Features"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-5 py-20 sm:px-10">
      <div className="mx-auto max-w-[760px]">
        <Reveal>
          <div className="mb-12 text-center">
            <Eyebrow>News &amp; FAQ</Eyebrow>
            <h2 className="mt-4 text-[clamp(28px,4vw,42px)] font-medium tracking-[-1px] text-ink">
              Questions, answered softly
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="neu-raised rounded-soft border-0 px-6"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-ink-soft">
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
