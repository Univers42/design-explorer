import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  {
    q: "How fast can I start taking bookings?",
    a: "Most people are live in under five minutes. Connect a calendar, customise your booking page, and share the link — that's it.",
  },
  {
    q: "Does BookedUp reduce no-shows?",
    a: "Yes. Automated email and SMS reminders fire before every appointment. Customers see an average 38% lift in show-up rates.",
  },
  {
    q: "Can I collect payments or deposits?",
    a: "On Pro and Team plans you can require a deposit or full payment at the moment of booking, powered by Stripe.",
  },
  {
    q: "Will it work with my existing tools?",
    a: "BookedUp syncs two-way with Google, Outlook and iCloud, and connects to Zapier, Stripe and your favourite CRM.",
  },
  {
    q: "Is there a free plan?",
    a: "Absolutely. The Solo plan is free forever and includes calendar sync, a booking page and email reminders.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-4 py-20">
      <div className="mx-auto max-w-[760px]">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4f8ff0]">
            Questions, softly answered
          </span>
          <h2 className="mt-3 text-balance text-4xl font-extrabold tracking-[-0.02em] text-[#202020] sm:text-5xl">
            Frequently asked
          </h2>
        </div>

        <div className="soft-raised mt-10 rounded-[24px] px-6 py-2 sm:px-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-dotted border-[#cfd6e2] last:border-0"
              >
                <AccordionTrigger className="py-5 text-base font-semibold text-[#202020] hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-[#5b6473]">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
