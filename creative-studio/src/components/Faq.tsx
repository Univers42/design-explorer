import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "./Parallax"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section className="relative bg-paper py-24 text-ink md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:px-12">
        <Reveal>
          <span className="eyebrow text-accent">Questions</span>
          <h2 className="display mt-4 text-4xl uppercase sm:text-5xl">
            Before You Scroll On
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/65 md:text-base">
            Everything you need to know about working with the studio — and how
            we turn a vision into a story worth telling.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-ink/15"
              >
                <AccordionTrigger className="py-6 text-left text-lg font-semibold uppercase tracking-wide text-ink hover:no-underline md:text-xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-sm leading-relaxed text-ink/70 md:text-base">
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
