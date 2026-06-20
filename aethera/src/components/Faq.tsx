import { Reveal } from "@/components/Reveal"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  {
    q: "What kind of projects do you take on?",
    a: "Brand worlds, digital experiences, launch films and the systems that hold them together. We work best with founders and teams who want one continuous story rather than scattered campaigns.",
  },
  {
    q: "How does a project begin?",
    a: "Always in silence — a listening phase where we map your ambition, audience and constraints. From there we shape a narrative spine before any visual work starts.",
  },
  {
    q: "Are your sites really this animated everywhere?",
    a: "Motion is purposeful. Every scroll-driven moment is GPU-composited and degrades gracefully; we fully honour prefers-reduced-motion so the story stays readable for everyone.",
  },
  {
    q: "What's your typical engagement length?",
    a: "Most studio engagements run six to twelve weeks. We also keep a small number of long-arc retainers for partners building toward the eternal.",
  },
]

export function Faq() {
  return (
    <section className="relative bg-[#f6f4ef] py-28 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent">
              <span className="h-px w-10 bg-accent" />
              Questions
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif text-4xl tracking-display text-[#0b0a08] sm:text-5xl">
              Before you
              <span className="italic text-[#6f6f6f]"> begin.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-sm text-[#6f6f6f]">
              The honest answers to what most people ask before reaching out.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <Accordion
            type="single"
            collapsible
            className="rounded-2xl border border-black/10 bg-white px-6"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-black/10"
              >
                <AccordionTrigger className="py-6 text-base text-[#0b0a08] hover:no-underline sm:text-lg [&>svg]:text-accent">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-[#6f6f6f]">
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
