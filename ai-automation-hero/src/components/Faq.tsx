import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { BlurIn } from "./Reveal"
import { Cross } from "./Shapes"

const faqs = [
  {
    q: "Do I need to write any code?",
    a: "Never. You build automations on a visual canvas or just describe the outcome in plain English — Hero's AI drafts the whole flow for you to tweak.",
  },
  {
    q: "How fast can I get a workflow live?",
    a: "Most teams ship their first production automation within an afternoon. Connecting your apps takes two clicks, and templates cover the common cases.",
  },
  {
    q: "Is my data used to train AI models?",
    a: "No. Your data is never used to train any model. We're SOC 2 Type II certified with granular roles, audit logs and optional EU data residency.",
  },
  {
    q: "What happens when I hit my run limit?",
    a: "Nothing breaks — we notify you and queue overflow runs. You can upgrade in one click or add metered runs at a flat per-run rate.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Plans are month-to-month (or yearly for the discount). Cancel whenever — your automations keep their history for 30 days.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="relative px-4 py-24 lg:px-8">
      <Cross className="absolute right-10 top-16 hidden animate-spin-slow lg:block" size={44} color="#ff7a45" />
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 flex flex-col items-center gap-4 text-center">
          <BlurIn>
            <span className="inline-flex items-center gap-2 rounded-full bg-teal px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink mBorder-2">
              FAQ
            </span>
          </BlurIn>
          <BlurIn delay={0.08}>
            <h2 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
              Questions, answered
            </h2>
          </BlurIn>
        </div>

        <BlurIn delay={0.12}>
          <Accordion type="single" collapsible className="flex flex-col gap-4">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-2xl border-0 bg-card px-5 mBorder mShadow-sm"
              >
                <AccordionTrigger className="py-5 font-display text-lg font-bold text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[0.95rem] font-semibold leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </BlurIn>
      </div>
    </section>
  )
}
