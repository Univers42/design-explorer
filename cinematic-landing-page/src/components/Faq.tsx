import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import FadeUp from "./FadeUp"

export default function Faq() {
  return (
    <section
      id="faq"
      className="relative border-t border-border bg-surface-1 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-gold glow-gold">
            FAQ
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-cinema sm:text-5xl">
            Questions from the dark.
          </h2>
          <p className="mt-5 max-w-sm text-muted-foreground">
            Everything about true black, delivery and accessibility. Still
            curious? The team replies fast.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-border"
              >
                <AccordionTrigger className="py-5 text-base font-medium text-foreground hover:no-underline data-[state=open]:text-gold">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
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
