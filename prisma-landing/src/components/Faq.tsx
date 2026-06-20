import { Reveal } from "./Reveal"
import { FAQ } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Faq() {
  return (
    <section className="relative overflow-hidden border-b-4 border-ink bg-chaos-orange py-20">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal rotate={-1}>
          <h2 className="font-anton text-5xl uppercase leading-[0.9] tracking-tight text-ink sm:text-7xl">
            QUESTIONS?{" "}
            <span className="text-stroke">SAME.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <Accordion type="single" collapsible className="space-y-4">
            {FAQ.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`item-${i}`}
                className="rotate-0 border-4 border-ink bg-chaos-cream px-5 shadow-brut transition-transform data-[state=open]:bg-chaos-yellow"
              >
                <AccordionTrigger className="py-5 font-archivo text-base uppercase tracking-wide text-ink hover:no-underline sm:text-lg">
                  <span className="flex items-center gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center border-2 border-ink bg-chaos-pink font-bungee text-xs text-chaos-cream">
                      {i + 1}
                    </span>
                    {item.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 font-grotesk text-base font-medium leading-relaxed text-ink">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
