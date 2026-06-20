import { faqs } from "@/data"
import { Reveal } from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-4 py-24">
      <Reveal className="mx-auto mb-12 max-w-2xl text-center">
        <span className="y2k-pill mb-5">✦ FAQ</span>
        <h2
          className="text-balance text-4xl font-black tracking-tight sm:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="holo-text">Questions?</span>{" "}
          <span className="chrome-text">Answered.</span>
        </h2>
      </Reveal>

      <Reveal>
        <div className="chrome-panel rounded-3xl px-6 py-2">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-white/12"
              >
                <AccordionTrigger className="py-5 text-base font-semibold text-white hover:no-underline hover:text-[#00ffff]">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-white/70">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Reveal>
    </section>
  )
}
