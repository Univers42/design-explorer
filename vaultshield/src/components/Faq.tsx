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
    <section id="help" className="relative bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <FadeUp className="text-center">
          <p className="mono text-xs uppercase tracking-[0.22em] text-neon-cyan glow-cyan">
            // Help
          </p>
          <h2 className="mt-4 text-[clamp(1.8rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
            Questions, answered in the dark.
          </h2>
        </FadeUp>

        <FadeUp delay={0.1} className="mt-12">
          <Accordion
            type="single"
            collapsible
            className="overflow-hidden rounded-2xl border border-oled-line bg-oled-900"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-oled-line px-5"
              >
                <AccordionTrigger className="py-5 text-base font-medium text-ink hover:text-neon-green hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-ink-mute">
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
