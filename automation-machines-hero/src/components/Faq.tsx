import { FAQS } from "@/data"
import { Reveal } from "@/components/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function Faq() {
  return (
    <section id="faq" className="px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <span className="inline-flex rounded-full bg-[var(--color-tertiary-container)] px-4 py-1.5 text-sm font-medium text-[var(--color-on-tertiary-container)]">
            FAQ
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--color-on-background)] sm:text-4xl lg:text-5xl">
            Questions from the floor.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
