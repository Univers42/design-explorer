import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section className="relative scroll-mt-24 bg-cream-deep px-4 py-24 sm:py-28">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHead
          align="left"
          eyebrow="Before you launch"
          title="Questions, answered gently"
          blurb="Everything a first-time voyager wonders about the slow road to Mars."
        />

        <Reveal delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="rounded-3xl border border-border bg-card px-5 shadow-soft sm:px-7"
          >
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="py-5 text-base font-medium text-bark hover:no-underline sm:text-lg">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-bark-soft">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
