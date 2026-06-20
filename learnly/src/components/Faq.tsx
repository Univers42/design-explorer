import { Reveal } from "@/components/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal from="left">
          <p className="chapter-label text-primary">Footnotes</p>
          <h2 className="narrative-xl mt-4 text-[clamp(2rem,4.5vw,3.2rem)]">
            The questions every reader{" "}
            <span className="italic text-primary">asks</span>.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">
            Honest answers before you turn the first page. Still wondering? Our
            team reads every message — really.
          </p>
        </Reveal>

        <Reveal from="right" delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="rounded-2xl border border-paper-edge bg-card px-5 shadow-[0_24px_60px_-50px_rgba(42,33,24,0.5)] sm:px-7"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-paper-edge"
              >
                <AccordionTrigger className="cursor-pointer py-5 text-left font-display text-lg font-600 text-foreground hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-ink-soft">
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
