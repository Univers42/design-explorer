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
    <section
      id="faq"
      className="relative border-y border-sepia-deep/30 bg-cream-deep/50 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <span className="date-stamp text-xs uppercase tracking-[0.2em]">
            ✎ Field notes
          </span>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
            Questions, <span className="italic text-rust">answered.</span>
          </h2>
          <p className="mt-4 text-ink-soft">
            Still developing a thought? Write to us and a route director will
            reply within a working day.
          </p>
          <div className="ticket mt-7 inline-flex flex-col gap-1 rounded-frame px-5 py-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft/70">
              Darkroom desk
            </span>
            <a
              href="mailto:hello@aetherisvoyage.co"
              className="font-display text-lg text-ink hover:text-rust"
            >
              hello@aetherisvoyage.co
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="paper-card rounded-frame px-6"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-sepia-deep/25"
              >
                <AccordionTrigger className="font-display text-lg text-ink hover:no-underline [&[data-state=open]]:text-rust">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-ink-soft">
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
