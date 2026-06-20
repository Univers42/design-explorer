import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const ITEMS = [
  {
    q: "How is Taskora different from other project tools?",
    a: "Taskora is built on a strict, rational grid system. Instead of piling on features, we reduce everything to its essential function — so your team sees only what matters and ships faster.",
  },
  {
    q: "Can I migrate from my current tool?",
    a: "Yes. We offer one-click importers for the most common project tools, and our team handles white-glove migration for Enterprise plans at no extra cost.",
  },
  {
    q: "Is my data secure?",
    a: "Taskora is SOC 2 Type II compliant with SSO, SCIM provisioning, and granular role-based access. All data is encrypted in transit and at rest.",
  },
  {
    q: "Do you offer a free trial?",
    a: "The Solo plan is free forever. Team and Enterprise plans include a 14-day trial with no credit card required.",
  },
  {
    q: "What does the demo cover?",
    a: "A 30-minute walkthrough tailored to your workflow — boards, automation, the deadline engine, and analytics — with time for your specific questions.",
  },
]

export function Faq() {
  return (
    <section className="bg-paper py-20 sm:py-28" aria-label="Frequently asked questions">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="label text-accent">05 — FAQ</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-swiss sm:text-4xl">
              Questions, answered.
            </h2>
            <p className="mt-4 text-mute">
              Everything you need to know before you book a demo. Still curious?
              Reach the team below.
            </p>
          </div>

          <div className="md:col-span-8">
            <Accordion
              type="single"
              collapsible
              defaultValue="item-0"
              className="border-t border-ink"
            >
              {ITEMS.map((it, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b border-hair"
                >
                  <AccordionTrigger className="cursor-pointer py-5 text-left text-base font-bold tracking-swiss hover:no-underline sm:text-lg">
                    <span className="flex items-baseline gap-4">
                      <span className="label text-mute">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {it.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-12 text-mute">
                    {it.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
