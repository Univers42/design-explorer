import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { Reveal } from "./Reveal"

export function Faq() {
  return (
    <section
      id="faq"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="flex items-center gap-3 text-ink/60">
            <span className="h-px w-10 bg-ink/30" />
            <span className="overline">Questions</span>
          </div>
          <h2 className="type-giant type-section mt-6 text-ink">
            Answers.
          </h2>
          <p className="mt-6 max-w-sm text-muted-foreground">
            Still unsure? Everything you need to switch in an afternoon — laid
            out plainly.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion
            type="single"
            collapsible
            className="border-t-[1.5px] border-ink"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-b-[1.5px] border-ink"
              >
                <AccordionTrigger className="py-6 text-left text-xl font-semibold tracking-tight text-ink hover:no-underline [&[data-state=open]]:text-vermillion">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-7 text-base leading-relaxed text-muted-foreground">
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
