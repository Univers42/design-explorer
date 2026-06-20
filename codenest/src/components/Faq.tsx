import { FAQS } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FadeUp } from "@/components/FadeUp"

export function Faq() {
  return (
    <section id="faq" className="px-3 py-20 sm:px-5 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <div className="lg:sticky lg:top-28">
            <span className="nb-tag nb-rot-2">FAQ</span>
            <h2 className="mt-5 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl">
              Questions?
              <br />
              We've got
              <br />
              <span className="bg-lime px-1">answers.</span>
            </h2>
            <p className="mt-5 max-w-xs font-grotesk text-ink/75">
              Still unsure? Scroll down and drop us a line — a real human replies.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion type="single" collapsible defaultValue="item-0">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
