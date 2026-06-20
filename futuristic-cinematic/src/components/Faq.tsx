import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQ } from "@/data"
import { SplitReveal } from "./Kinetic"

export function Faq() {
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-cyan uppercase">
            // FAQ
          </p>
          <h2 className="font-display text-[clamp(2rem,6vw,4rem)] leading-[0.95] font-bold tracking-tight uppercase">
            <SplitReveal as="span" by="word" text="Good questions" stagger={0.08} />
          </h2>
        </div>

        <Accordion
          type="single"
          collapsible
          className="overflow-hidden rounded-2xl border border-white/10 bg-card px-5"
        >
          {FAQ.map((item, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-white/10"
            >
              <AccordionTrigger className="cursor-pointer py-5 font-display text-sm font-bold tracking-tight uppercase hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="font-mono text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
