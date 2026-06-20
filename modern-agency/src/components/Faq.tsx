import { FadeUp } from "./FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-aurora-cyan">
            Questions
          </span>
          <h2 className="mt-4 text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
            Everything you need before we begin.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-dim">
            Still curious? Drop us a line below — we usually reply within a day.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="rounded-aurora glass-soft px-6 sm:px-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-white/10"
                >
                  <AccordionTrigger className="py-5 text-left text-base font-medium text-ink hover:no-underline [&[data-state=open]]:text-aurora-cyan">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[15px] leading-relaxed text-ink-dim">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
