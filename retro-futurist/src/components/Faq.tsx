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
    <section id="faq" className="scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <FadeUp className="text-center">
          <p className="font-mono text-sm uppercase tracking-[0.2em] neon-cyan">
            // faq
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-5xl">
            Frequencies, decoded
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="mt-10 rounded-2xl border border-white/10 bg-card px-6"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-white/10"
              >
                <AccordionTrigger className="font-display text-base hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-foreground/60">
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
