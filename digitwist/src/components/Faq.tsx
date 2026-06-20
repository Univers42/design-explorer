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
    <section id="faq" className="relative bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <FadeUp className="text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-chan-r">
            // questions
          </span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-white sm:text-6xl">
            Answers, <span className="rgb-split">de-fringed</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.1} className="mt-12">
          <Accordion
            type="single"
            collapsible
            className="rgb-frame rounded-2xl px-6"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-white/10"
              >
                <AccordionTrigger className="py-5 text-base font-medium text-white hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-white/60">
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
