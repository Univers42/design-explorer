import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"
import { Reveal } from "./Reveal"
import { LeafMark } from "./Leaf"

export function Faq() {
  return (
    <section id="faq" className="relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
            Questions
          </p>
          <h2 className="mt-3 font-serif text-4xl text-bark text-balance sm:text-5xl">
            Everything you'd ask at the gate
          </h2>
          <p className="mt-4 max-w-md text-lg text-soil/85 text-pretty">
            Real answers for real ground. Still wondering? Walk your fields with
            an agronomist — no slides, just soil.
          </p>
          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-border bg-paper p-4 shadow-soft">
            <span className="grid size-11 place-items-center rounded-xl bg-moss/15 text-leaf">
              <LeafMark className="size-6 animate-sway" fill="#2f6b3a" />
            </span>
            <div>
              <p className="text-sm font-semibold text-bark">Talk to a grower</p>
              <a
                href="#contact"
                className="cursor-pointer text-sm text-leaf underline-offset-2 hover:underline"
              >
                Book a free field walk →
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="card-organic divide-y divide-border px-6"
          >
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="py-5 font-serif text-lg font-semibold text-bark hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-soil/85">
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
