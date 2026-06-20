import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Faq() {
  return (
    <section id="faq" className="px-3 py-20 sm:px-5">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="mb-10 text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-brass-400">
              The Manual
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.2rem)] font-bold leading-tight tracking-tight text-parchment-50 emboss">
              Questions, answered
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {/* Leather-bound ledger */}
          <div className="surface-leather stitched tex-grain rounded-2xl p-3 sm:p-5">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="w-full"
            >
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={f.q}
                  value={`item-${i}`}
                  className="border-b border-brass-700/30 last:border-b-0"
                >
                  <AccordionTrigger className="px-3 py-5 text-left font-display text-lg font-semibold tracking-tight text-parchment-100 hover:no-underline [&[data-state=open]>svg]:text-brass-300 [&>svg]:text-brass-400">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pb-5 text-[15px] leading-relaxed text-parchment-200/85">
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
