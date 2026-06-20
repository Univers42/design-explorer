import { Reveal } from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="mb-12 text-center">
        <span className="inline-block border-[3px] border-black bg-[var(--accent-yellow)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-tight">
          // Questions
        </span>
        <h2 className="mt-5 font-display text-[clamp(2rem,6vw,4rem)] font-bold uppercase leading-[0.9] tracking-brutal">
          NO BS,
          <br />
          JUST ANSWERS.
        </h2>
      </Reveal>

      <Reveal>
        <Accordion type="single" collapsible defaultValue="item-0" className="space-y-4">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  )
}
