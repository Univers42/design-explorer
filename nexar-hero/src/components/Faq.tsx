import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff7ac2]">
            FAQ
          </span>
          <h2 className="mt-3 text-balance font-serif-display text-4xl text-white sm:text-5xl">
            Questions, answered clearly
          </h2>
          <p className="mt-4 text-white/70">
            Everything you might want to know before you let the fog lift.
          </p>
        </div>

        <div className="glass-strong rounded-3xl px-5 py-2 sm:px-7">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-white/12"
              >
                <AccordionTrigger className="py-5 text-base font-medium text-white hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-white/75">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
