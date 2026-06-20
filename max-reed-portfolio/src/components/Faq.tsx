import { FadeUp } from "./FadeUp"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <div className="lg:sticky lg:top-28">
            <span className="font-mono text-[11px] tracking-[0.22em] text-cyan glow-cyan">
              // QUERY_LOG
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              FAQ<span className="animate-blink text-magenta">_</span>
            </h2>
            <p className="mt-4 max-w-xs font-mono text-[13px] leading-[1.7] text-ink-dim">
              Common queries, answered straight. Anything else — open a channel
              below.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-b border-line"
              >
                <AccordionTrigger className="cursor-pointer py-5 font-mono text-[14px] font-medium tracking-tight text-ink hover:no-underline hover:text-cyan [&[data-state=open]]:text-cyan">
                  <span className="flex items-center gap-3">
                    <span className="font-display text-[11px] text-cyan">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 font-mono text-[13px] leading-[1.7] text-ink-dim">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
