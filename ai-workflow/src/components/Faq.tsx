import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "@/components/motion"
import { FAQS } from "@/data"

export function Faq() {
  return (
    <section id="faq" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan">
            FAQ
          </span>
          <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Questions, <span className="text-gradient-static">answered</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Still curious? Drop us a line below and a human (assisted by an
            agent, naturally) will get back fast.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="rounded-3xl border border-white/10 bg-card/50 px-5"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-white/10"
              >
                <AccordionTrigger className="py-5 text-base font-medium hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
