import { FAQS } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function Faq() {
  return (
    <section id="faq" className="border-b-[3px] border-ink bg-cyan py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="inline-block border-[3px] border-ink bg-paper px-3 py-1 font-display text-xs uppercase tracking-widest text-ink shadow-block-sm">
            FAQ
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.25rem,6vw,4rem)] uppercase leading-[0.9] tracking-tight text-ink">
            Got <br />
            <span className="bg-pink px-2">questions?</span>
          </h2>
          <p className="mt-4 max-w-sm font-sans text-lg font-medium text-ink/80">
            The straight answers, no run-around. Still stuck? Hit the form below
            and a real human gets back fast.
          </p>
        </div>

        <Accordion type="single" collapsible className="flex flex-col gap-4">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-card">
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
