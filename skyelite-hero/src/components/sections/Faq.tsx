import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { SectionHeading } from "@/components/SectionHeading"

export function Faq() {
  return (
    <section id="faq" className="relative bg-surface-alt py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHeading
          align="left"
          eyebrow="Good to know"
          title="Questions, answered straight"
          subtitle="No jargon, no asterisks. Still curious? Your concierge replies within minutes, day or night."
          className="lg:sticky lg:top-28 lg:self-start"
        />

        <div className="rounded-3xl border border-hairline bg-white p-3 shadow-[0_12px_40px_rgba(16,24,40,0.06)] sm:p-6">
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="px-2">
                <AccordionTrigger className="py-5 text-base font-semibold text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-ink-soft">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
