import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Faq() {
  return (
    <section
      id="faq"
      className="relative border-t border-[rgba(138,77,255,0.25)] py-24 md:py-32"
    >
      <div className="relative mx-auto max-w-4xl px-5 md:px-8">
        <Reveal>
          <div className="text-center">
            <p className="font-hud text-xs uppercase tracking-[0.35em] text-[#ff2e97]">
              ▚ FIELD INTEL
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight md:text-6xl">
              Before you <span className="neon-cyan">jack in</span>
            </h2>
          </div>
        </Reveal>

        <Reveal y={28} className="mt-12">
          <Accordion type="single" collapsible defaultValue="item-0" className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger>
                  <span className="flex items-center gap-3">
                    <span className="font-hud text-xs text-[#8a4dff]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
