import { FadeUp } from "./FadeUp"
import { faqs } from "@/data"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <FadeUp className="text-center">
        <span className="glass inline-flex rounded-full px-3.5 py-1 text-xs font-medium text-[var(--color-system-cyan)]">
          FAQ
        </span>
        <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl">
          Questions, answered
        </h2>
      </FadeUp>

      <FadeUp delay={0.1} className="mt-12">
        <div className="glass glass-sheen rounded-[var(--radius-window)] px-6 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-[var(--color-glass-border)]"
              >
                <AccordionTrigger className="py-5 text-base font-medium text-[var(--color-ink)] hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[var(--color-ink-dim)]">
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
