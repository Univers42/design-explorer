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
    <section id="faq" className="relative scroll-mt-20 bg-paper-2 px-6 py-20 md:px-12 lg:px-16 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-kraft-deep">
            Questions
          </span>
          <h2 className="font-hand mt-3 text-4xl font-bold leading-[1.05] text-marker md:text-5xl">
            Things founders <span className="text-redink">actually</span> ask.
          </h2>
          <p className="mt-5 max-w-sm text-pencil">
            Can't find it? Scrawl us a note below — we reply like humans, not a
            help-desk macro.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="ink-box shadow-marker bg-paper px-6 py-2">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b-2 border-dashed border-marker last:border-b-0"
                >
                  <AccordionTrigger className="cursor-pointer py-5 font-hand text-lg font-bold text-marker hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[15px] leading-relaxed text-pencil">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
