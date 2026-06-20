import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FadeDown } from "@/components/FadeDown"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <FadeDown>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
              FAQ
            </p>
          </FadeDown>
          <FadeDown delay={0.1}>
            <h2 className="mt-3 text-4xl font-bold tracking-tight-custom md:text-5xl">
              Questions, answered
            </h2>
          </FadeDown>
        </div>

        <FadeDown delay={0.15}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="mt-10 rounded-2xl border border-border bg-card px-6"
          >
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="text-base hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeDown>
      </div>
    </section>
  )
}
