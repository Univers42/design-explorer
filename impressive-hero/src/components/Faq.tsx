import Reveal from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

export default function Faq() {
  return (
    <section id="faq" className="relative px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="text-center font-mono-rf text-[11px] uppercase tracking-[0.34em] text-pink">
            // 05 — Signal FAQ
          </p>
          <h2 className="mt-3 text-center font-display text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
            Frequencies, <span className="neon-cyan">decoded</span>.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <Accordion
            type="single"
            collapsible
            className="mt-12 overflow-hidden rounded-md rf-panel"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-b border-[rgba(0,240,255,0.15)] px-5"
              >
                <AccordionTrigger className="py-5 font-display text-sm font-bold uppercase tracking-wide text-white hover:no-underline hover:text-cyan">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="font-mono-rf text-sm text-muted-foreground">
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
