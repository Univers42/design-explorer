import { Reveal } from "@/components/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="lore" className="relative py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.28em] text-cell">
            The lore
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-tight text-spore">
            Questions from the curious.
          </h2>
          <p className="mt-4 max-w-sm text-mist">
            Everything you might want to know before you let something living
            touch your skin.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <Accordion type="single" collapsible defaultValue="item-0">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
