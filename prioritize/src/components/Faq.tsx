import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"
import { Reveal } from "./Reveal"

export function Faq() {
  return (
    <section id="faq" className="bg-[#FDFDFD] py-24 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#16a34a] bg-[#e7f6ec] rounded-md">
              FAQ
            </span>
            <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-[#141414]">
              Questions, answered.
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12 rounded-2xl border border-black/[0.08] bg-white px-6">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-base font-medium text-[#141414] hover:no-underline py-5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] leading-relaxed text-gray-500 pb-5">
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
