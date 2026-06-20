import { FAQS } from "@/data"
import { SectionHeading } from "./SectionHeading"
import { Reveal } from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="Docs & FAQ"
          title="Everything you'd ask"
          accent="before autopilot."
        />
        <Reveal delay={80}>
          <Accordion
            type="single"
            collapsible
            className="mt-10 overflow-hidden rounded-2xl border border-line bg-white/75 backdrop-blur-sm"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-line px-5 transition-colors duration-150 hover:bg-white"
              >
                <AccordionTrigger
                  className="py-5 text-left text-base text-ink no-underline hover:no-underline [&[data-state=open]>svg]:text-accent"
                  style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
                >
                  {f.q}
                </AccordionTrigger>
                <AccordionContent
                  className="pb-5 text-sm leading-relaxed text-ink-soft/85"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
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
