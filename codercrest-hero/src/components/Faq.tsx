import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQ } from "@/data"
import { FadeUp } from "@/components/FadeUp"

export function Faq() {
  return (
    <section id="faq" className="relative z-10 mx-auto max-w-3xl px-4 py-24 md:py-32">
      <FadeUp className="text-center">
        <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[var(--color-ai-soft)]">
          // faq
        </span>
        <h2 className="mt-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-5xl">
          Questions, <span className="cc-grad-ai">answered</span>
        </h2>
      </FadeUp>

      <FadeUp delay={0.08} className="mt-10">
        <Accordion type="single" collapsible className="cc-card divide-y divide-[var(--color-line)] px-5">
          {FAQ.map((item) => (
            <AccordionItem key={item.q} value={item.q} className="border-[var(--color-line)]">
              <AccordionTrigger className="cursor-pointer py-5 text-base font-medium text-[var(--color-ink)] hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-[var(--color-ink-dim)]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </FadeUp>
    </section>
  )
}
