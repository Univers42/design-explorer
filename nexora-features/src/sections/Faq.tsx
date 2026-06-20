import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useReveal } from "@/lib/useReveal"

const QA = [
  {
    q: "What exactly is Nexora?",
    a: "Nexora is a curiosity-led research tool: AI-powered search that answers with confidence and shows its sources. We just happen to dress every answer in warm, analog film.",
  },
  {
    q: "Are the answers actually sourced?",
    a: "Yes. Every frame carries receipts — stamped, dated, and traceable. From complex topics to quick facts, you can trust what you learn from each search.",
  },
  {
    q: "Why does it look like old film?",
    a: "Because nostalgia builds trust. The grain, sepia warmth and light leaks are pure aesthetic — accuracy underneath is fully modern and real-time.",
  },
  {
    q: "Can my team use one account?",
    a: "Solo plans are single-seat. The Studio edition adds shared shoots, admin controls and SSO for the whole crew.",
  },
  {
    q: "Is there a free edition?",
    a: "Always. The Polaroid edition is free forever — 50 cited questions a day, no card required.",
  },
]

export function Faq() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section id="faq" className="relative scroll-mt-24 py-20 sm:py-28">
      <div ref={ref} className="reveal mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="font-type text-xs uppercase tracking-[0.3em] text-rust">
            Field Notes
          </span>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
            Notes from the margins.
          </h2>
          <p className="mt-4 max-w-sm font-body text-ink-soft">
            Scribbled answers to the questions we hear most. Still curious? Develop
            a conversation below.
          </p>
          <div className="mt-8 hidden rotate-[-2deg] lg:block">
            <div className="ticket inline-block bg-cream-deep/50 px-5 py-4">
              <p className="polaroid-caption text-sm leading-relaxed text-ink">
                “Ask with confidence.
                <br />
                Powered by AI.”
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-sm border border-ink/15 bg-[#fbf4e3] px-6 shadow-[0_14px_30px_-18px_rgba(28,18,8,0.5)]">
          <Accordion type="single" collapsible defaultValue="item-0">
            {QA.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>
                  <p className="font-body text-[15px] leading-relaxed text-ink-soft">
                    {item.a}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
