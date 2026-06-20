import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FadeUp } from "@/components/FadeUp"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <FadeUp className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            Learning
          </p>
          <h2 className="text-display mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Questions, answered
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="mt-10 rounded-2xl glass px-6"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-white/10"
              >
                <AccordionTrigger className="text-base hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
