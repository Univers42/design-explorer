import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { Reveal } from "./Reveal"
import { Daisy } from "./Daisy"

export function Faq() {
  return (
    <section id="journal" className="relative overflow-hidden bg-cream-deep/60 py-24 sm:py-32">
      <Daisy className="anim-sway pointer-events-none absolute right-[6%] top-16 h-28 w-28 opacity-20" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-moss">
            From the field journal
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-medium text-forest-deep">
            Everything you wanted to ask the daisies.
          </h2>
          <p className="mt-5 max-w-sm text-bark/70">
            Honest answers about how we grow, distil and ship — and how the
            bottle finds its way back to the soil.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-[2rem] border border-forest/12 bg-petal p-3 sm:p-5 soft-shadow">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-forest/12"
                >
                  <AccordionTrigger className="px-3 py-5 font-display text-lg font-semibold text-forest-deep hover:no-underline sm:text-xl">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-3 text-base leading-relaxed text-bark/70">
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
