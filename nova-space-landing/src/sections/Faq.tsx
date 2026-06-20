import { Reveal } from "@/components/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  {
    q: "What does 'over five decades of excellence' actually mean?",
    a: "NOVA has flown launch vehicles continuously since 1976, accumulating more than 240 missions across light, medium, heavy and deep-space classes with a 99.4% success record.",
  },
  {
    q: "Which fleet vehicle fits my payload?",
    a: "NOVA-1 for sub-1.5t rideshares, NOVA-9 for the 18t medium class, NOVA Heavy for up to 63t, and the NOVA Deep kick stage for trajectories beyond Earth orbit. Our team maps your payload to the right chapter of the fleet.",
  },
  {
    q: "Do you support sun-synchronous and custom inclinations?",
    a: "Yes. Typical insertion accuracy is better than 5 cm/s, supporting precise sun-synchronous tracks (e.g. 98.6° at 550 km) as well as bespoke inclinations.",
  },
  {
    q: "How early should we book a slot?",
    a: "Light and medium-lift manifests open 9–18 months out; heavy and deep-space missions are planned years in advance. Start the conversation early and we'll hold a window.",
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      className="relative mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-24 md:px-8 md:py-32"
    >
      <Reveal from="up">
        <div className="mb-4 flex items-center gap-4 font-body text-xs uppercase tracking-[0.35em] text-muted-foreground">
          <span className="text-foreground">Footnotes</span>
          <span className="h-px w-12 div-line" />
          <span>Before You Commit</span>
        </div>
      </Reveal>
      <Reveal from="up" delay={80}>
        <h2 className="mb-10 font-display text-3xl font-light uppercase tracking-tighter md:text-5xl">
          Questions, answered.
        </h2>
      </Reveal>

      <Reveal from="up" delay={140}>
        <Accordion
          type="single"
          collapsible
          className="border-t border-nav-border"
        >
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-b border-nav-border"
            >
              <AccordionTrigger className="py-6 font-display text-lg font-medium tracking-tight text-foreground hover:no-underline md:text-xl">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 font-body text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  )
}
