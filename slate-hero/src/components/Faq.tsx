import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Reveal } from "./Reveal"

const FAQS = [
  {
    q: "Is all this motion going to slow me down?",
    a: "Never. Every animation is GPU-accelerated and capped under a frame. Slate uses transforms and opacity only — the work feels faster, not heavier.",
  },
  {
    q: "I get motion sickness. Can I turn it off?",
    a: "Yes. Slate fully respects your system 'reduce motion' setting and includes an in-app toggle. Transitions become instant while everything stays usable.",
  },
  {
    q: "Can my whole team collaborate live?",
    a: "Absolutely. Presence, cursors and status changes sync in real time, with smart entrance animations so updates from teammates never surprise you.",
  },
  {
    q: "Do you offer a free plan?",
    a: "Yes — the Starter plan is free forever for a single board and up to three members. Upgrade the moment your ideas outgrow it.",
  },
  {
    q: "How quickly can we migrate?",
    a: "Most teams import from their old tool and are moving on Slate the same afternoon. Boards, timelines and members come across in a few clicks.",
  },
]

export function Faq() {
  return (
    <section id="resources" className="relative bg-[#070a12] py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-accent/80">Resources</span>
          <h2 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
            Questions, <span className="text-motion-gradient">answered</span>
          </h2>
        </Reveal>

        <Reveal className="mt-12" delay={80}>
          <Accordion type="single" collapsible className="glass-panel rounded-2xl px-5 sm:px-7">
            {FAQS.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-white/8">
                <AccordionTrigger className="py-5 text-base text-white hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-white/55">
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
