import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FadeUp } from "./FadeUp"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <FadeUp className="mb-10 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-y2k-pink glow-pink">
          // FAQ
        </span>
        <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          <span className="text-chrome">Quick</span> <span className="text-iris">answers</span>
        </h2>
      </FadeUp>

      <FadeUp>
        <Accordion type="single" collapsible className="card-holo rounded-2xl px-6">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-white/10"
            >
              <AccordionTrigger className="py-5 text-left font-display text-base font-semibold tracking-wide text-white hover:no-underline hover:text-y2k-cyan">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-y2k-lilac/80">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </FadeUp>
    </section>
  )
}
