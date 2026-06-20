import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FadeUp } from "./FadeUp"

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "A focused Spark engagement runs 2–3 weeks. A full Forge identity is an 8-week dedicated sprint. We scope precisely on the discovery call so there are no surprises.",
  },
  {
    q: "Who actually does the work?",
    a: "Every engagement is led hands-on by a studio founder. We stay deliberately small so the people you meet are the people designing your brand.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes. Roughly half our work is for founders shaping a category from scratch. The Spark tier exists exactly for that moment.",
  },
  {
    q: "What do I get at handoff?",
    a: "Organized source files (Figma + vector), exported assets in every format you'll need, a brand guideline, and a motion kit where applicable. Everything is yours.",
  },
  {
    q: "Can you build the website too?",
    a: "Absolutely — design and build are a single discipline for us. The Inferno tier covers ongoing web design and front-end build alongside the identity.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="relative bg-black py-24 md:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 md:px-12 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeUp>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ember">
            Questions
          </span>
          <h2 className="mt-4 text-4xl font-[900] uppercase leading-[0.95] tracking-tighter text-white md:text-5xl">
            Before you reach out.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Still unsure? Drop us a line below — we answer every inquiry
            personally within two business days.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="w-full"
          >
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-white/10"
              >
                <AccordionTrigger className="cursor-pointer py-5 text-base font-semibold text-white hover:no-underline md:text-lg">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  )
}
