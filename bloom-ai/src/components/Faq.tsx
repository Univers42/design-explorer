import { Reveal } from "./Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion"

const QA = [
  {
    q: "Do I need any design experience?",
    a: "Not at all. Bloom is built to be friendly and forgiving — just describe what you'd like in plain words and the assistant guides you the rest of the way.",
  },
  {
    q: "Can I use the 3D structures in real installations?",
    a: "Yes. Sculpted builds export as standard 3D files plus a parts list, so florists and set designers can recreate them physically.",
  },
  {
    q: "Will Bloom remember my style?",
    a: "Every design you keep is saved to your Growth Archive, which gently learns your palettes and shapes so suggestions feel more 'you' over time.",
  },
  {
    q: "Is there a free plan?",
    a: "The Sprout plan is free forever with 20 AI designs a month. Upgrade to Bloom anytime for unlimited designs and 3D sculpting.",
  },
  {
    q: "How does the care coach work?",
    a: "For any real-world arrangement, Bloom builds a watering, light and feeding schedule and sends gentle reminders so your plants stay happy.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-12 text-center">
          <span className="clay-pill mb-4 inline-block px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-[color:var(--color-grape)]">
            Friendly answers
          </span>
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Questions, gently{" "}
            <span className="italic text-grad">answered</span>
          </h2>
        </Reveal>

        <Reveal>
          <Accordion type="single" collapsible className="space-y-4">
            {QA.map((item, i) => (
              <AccordionItem key={item.q} value={`item-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
