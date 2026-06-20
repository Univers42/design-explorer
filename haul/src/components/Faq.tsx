import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { Reveal } from "./Reveal"

export function Faq() {
  return (
    <section id="faq" className="border-b-[5px] border-ink">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-sm font-bold uppercase tracking-[0.4em] text-red">
              // Straight answers
            </p>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] sm:text-6xl">
              QUESTIONS?
              <br />
              WE GOT EM.
            </h2>
            <p className="mt-5 max-w-sm font-sans text-ink-soft">
              No call-center runaround. The honest answers shippers ask before
              their first haul.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="border-[3px] border-ink bg-white shadow-brutal"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b-[3px] border-ink last:border-b-0"
              >
                <AccordionTrigger className="px-5 py-5 font-display text-lg uppercase no-underline hover:bg-acid hover:no-underline data-[state=open]:bg-acid sm:text-xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="border-t-[3px] border-ink px-5 pt-4 pb-5 font-sans text-base leading-snug text-ink-soft">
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
