import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { Reveal, SectionHead } from "./Reveal"

export function Faq() {
  return (
    <section id="faq" className="relative border-t border-green-dim bg-card/30 py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHead kicker="man terra" title="frequently asked" />

        <Reveal>
          <div className="panel">
            <Accordion type="single" collapsible className="px-4">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="border-green-dim"
                >
                  <AccordionTrigger className="text-left text-base text-green hover:no-underline">
                    <span>
                      <span className="text-green-dim">? </span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    <span className="text-green-dim"># </span>
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
