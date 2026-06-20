import { FadeUp } from "./FadeUp"
import { faqs } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-5 py-24 md:px-10">
      <FadeUp className="text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-iridescent">
          FAQ
        </p>
        <h2 className="glow-text text-4xl font-medium tracking-[-1px] md:text-5xl">
          Questions,{" "}
          <span className="font-serif italic font-normal text-iridescent">
            answered.
          </span>
        </h2>
      </FadeUp>

      <FadeUp delay={0.1} className="mt-10">
        <div className="holo-ring px-6 py-2">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-border"
              >
                <AccordionTrigger className="text-base font-medium text-fg hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </FadeUp>
    </section>
  )
}
