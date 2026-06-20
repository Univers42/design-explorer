import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { Reveal } from "./Reveal"

export function Faq() {
  return (
    <section className="bg-paper py-24 text-ink">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold-deep" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
              Due diligence
            </span>
          </div>
          <h2 className="mt-5 font-display text-4xl leading-tight text-navy md:text-5xl">
            Questions allocators ask first.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="mt-10 w-full">
            {FAQS.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-navy">{f.q}</AccordionTrigger>
                <AccordionContent className="text-ink/70">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
