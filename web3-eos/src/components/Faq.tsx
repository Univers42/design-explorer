import { faqs } from "@/data"
import { FadeUp } from "./FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-[820px] px-6 py-24 md:px-10">
      <FadeUp className="text-center">
        <p className="font-mono text-xl uppercase tracking-[0.3em] text-[var(--color-vapor-cyan)] glow-cyan">
          {"// faq"}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-chrome md:text-5xl">
          Questions, answered
        </h2>
      </FadeUp>

      <FadeUp className="mt-12">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="mb-3 overflow-hidden rounded-xl border border-[rgba(255,113,206,0.22)] bg-[rgba(18,0,38,0.7)] px-5"
            >
              <AccordionTrigger className="py-5 font-display text-base font-medium text-white hover:no-underline data-[state=open]:text-[var(--color-vapor-cyan)]">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-white/65">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </FadeUp>
    </section>
  )
}
