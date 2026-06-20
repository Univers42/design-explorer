import { FAQ } from "@/data"
import { Reveal } from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">Questions</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-silver-bright sm:text-5xl">
              The fine print, in plain words.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-fog">Still curious? Start a chat — Viktor answers these himself.</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="panel-glass rounded-2xl px-6">
            <Accordion type="single" collapsible className="w-full">
              {FAQ.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-silver/12">
                  <AccordionTrigger className="font-display text-base text-silver-bright hover:no-underline data-[state=open]:text-gold">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-fog">
                    {item.a}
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
