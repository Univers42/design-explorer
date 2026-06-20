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
    <section id="faq" className="border-t-4 border-black bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <Reveal className="md:col-span-4">
          <span className="label text-neutral-500">[ 04 — Questions ]</span>
          <h2 className="mt-6 font-display text-5xl font-black leading-[0.9] tracking-tight md:text-6xl">
            Asked
            <br />
            <em className="font-normal italic">often.</em>
          </h2>
          <p className="mt-6 font-body text-base leading-relaxed text-neutral-600">
            Still unsure? Write to us below — a human, not a bot, answers within
            one business day.
          </p>
        </Reveal>

        <div className="md:col-span-8">
          <Reveal>
            <Accordion type="single" collapsible className="border-t border-black">
              {FAQS.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
