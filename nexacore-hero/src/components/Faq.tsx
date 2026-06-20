import { FAQS } from "@/data"
import { FadeUp } from "./FadeUp"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <FadeUp className="text-center">
          <span className="grad-brass sk-gloss sk-raised inline-block rounded-full px-4 py-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#2a1d09]">
            Thinking
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-foreground sk-engrave sm:text-5xl">
            Questions from the floor
          </h2>
        </FadeUp>

        <FadeUp delay={0.05} className="mt-12">
          <div className="tex-brushed tex-noise sk-raised sk-gloss rounded-[1.6rem] border border-black/10 px-5 py-2 sm:px-7">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b border-black/10 last:border-b-0"
                >
                  <AccordionTrigger className="cursor-pointer py-5 text-left font-display text-base font-semibold text-foreground hover:no-underline sk-engrave">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted">
                    {item.a}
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
