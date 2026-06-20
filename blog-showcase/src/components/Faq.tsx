import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { FadeUp } from "@/components/FadeUp"

const QA = [
  {
    q: "What gear do you actually shoot with?",
    a: "A mix of full-frame and crop bodies, plus a handful of fast primes. The Gear topic covers exactly why — and when each system earns its place in the bag.",
  },
  {
    q: "How often do new essays grow here?",
    a: "Roughly one long-form essay each week, plus shorter field notes. Subscribers get them first, before they're released into the wider wild.",
  },
  {
    q: "Can I use your editing presets?",
    a: "The Editing essays walk through the full colour-grading approach step by step. Presets that capture the living signature are shared with newsletter subscribers.",
  },
  {
    q: "Do you take on commissioned work?",
    a: "Selectively. The Business topic covers pricing and process; for enquiries, subscribe and reply to any letter — every message is read.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="px-5 py-20">
      <div className="mx-auto max-w-3xl">
        <FadeUp>
          <div className="text-center">
            <span className="inline-flex items-center rounded-pod bg-membrane/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-spore">
              FAQ
            </span>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.025em] text-sap md:text-5xl">
              Questions, <span className="bio-gradient-text">answered</span>
            </h2>
          </div>
        </FadeUp>

        <FadeUp delay={0.06} className="mt-10">
          <Accordion type="single" collapsible defaultValue="item-0">
            {QA.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
