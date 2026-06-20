import { FadeUp } from "@/components/FadeUp"
import { SectionLabel } from "@/components/SectionLabel"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <FadeUp className="mb-12 text-center">
          <div className="flex justify-center">
            <SectionLabel index="05" title="FLIGHT MANUAL" />
          </div>
          <h2 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
            Mission <span className="text-hud glow-text-soft">debrief</span>.
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-hud/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
