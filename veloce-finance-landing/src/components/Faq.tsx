import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { Reveal } from "./Reveal"

const FAQS = [
  {
    q: "How fast is 'lightspeed' really?",
    a: "Most domestic transfers settle in under 400ms. Cross-border averages under 5 seconds — and the app shows you the exact moment it lands.",
  },
  {
    q: "What are micro-interactions, in plain terms?",
    a: "They're the tiny bits of feedback — a press, a vibration, a check mark drawing itself — that confirm your action instantly so you never wonder if it worked.",
  },
  {
    q: "Is my money safe?",
    a: "Funds are held with regulated partner banks and every send is confirmed with biometrics. Balances are insured up to local protection limits.",
  },
  {
    q: "Are there hidden fees?",
    a: "No. Personal sends are 0.0%. Currency conversion uses the live mid-market rate with a small, visible spread shown before you confirm.",
  },
  {
    q: "Can I use Veloce for my team?",
    a: "Yes — the Fleet plan adds multi-user controls, approval flows and a full API with webhooks for your finance stack.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="bg-white px-6 py-24 md:px-12">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 className="text-center font-manrope text-3xl font-semibold tracking-[-0.02em] text-[#00041f] md:text-5xl">
            Questions, <span className="brand-grad">answered.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="mt-10">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="rounded-2xl border border-[rgba(0,4,31,0.08)] mb-3 px-5 transition-colors duration-150 hover:bg-[#f4f6fb] data-[state=open]:bg-[#f4f6fb]"
                >
                  <AccordionTrigger className="py-5 font-manrope text-lg font-semibold text-[#00041f] hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-inter text-[15px] leading-relaxed text-[#49484f]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
