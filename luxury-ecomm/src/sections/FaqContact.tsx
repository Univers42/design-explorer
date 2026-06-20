import { useState } from "react"
import { Check } from "lucide-react"
import { faqs } from "@/data"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useReveal } from "@/lib/useReveal"
import { cn } from "@/lib/utils"

function Subscribe() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!name.trim()) return setError("Please tell us your name.")
    if (!ok) return setError("Please enter a valid email address.")
    setError(null)
    setSent(true)
  }

  return (
    <div id="subscribe" className="flex flex-col">
      <p className="eyebrow eyebrow-accent mb-4">The Subscription</p>
      <h3 className="display text-[clamp(2rem,4vw,3.2rem)] font-black text-ink">
        Receive the
        <br />
        <span className="italic font-medium">next issue</span>.
      </h3>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
        The quarterly editorial, first-look lookbooks, and atelier dispatches —
        delivered the moment they are printed.
      </p>

      {sent ? (
        <div className="mt-8 flex items-center gap-3 border border-ink bg-paper-deep px-5 py-5">
          <span className="flex size-9 shrink-0 items-center justify-center bg-accent text-white">
            <Check size={18} />
          </span>
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              Welcome to the house, {name.split(" ")[0]}.
            </p>
            <p className="text-sm text-ink-faint">
              Your first issue is on its way to {email}.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sub-name" className="folio">
              Full name
            </label>
            <input
              id="sub-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Inès Dupré"
              className="border-0 border-b-2 border-rule bg-transparent px-0 py-2.5 font-display text-lg text-ink placeholder:text-ink-faint/60 focus:border-accent focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sub-email" className="folio">
              Email address
            </label>
            <input
              id="sub-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@maison.com"
              aria-invalid={!!error}
              className="border-0 border-b-2 border-rule bg-transparent px-0 py-2.5 font-display text-lg text-ink placeholder:text-ink-faint/60 focus:border-accent focus:outline-none"
            />
          </div>

          {error && (
            <p className="font-mono text-[0.72rem] uppercase tracking-wide text-accent">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn-ink mt-2 cursor-pointer self-start px-8 py-4"
          >
            Subscribe to the Issue
          </button>
        </form>
      )}
    </div>
  )
}

export function FaqContact() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="faq" ref={ref} className="border-b border-rule">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="reveal mb-12 border-b border-rule pb-6">
          <p className="folio mb-3">№ 06 — The Reader's Desk</p>
          <h2 className="display text-[clamp(2.4rem,5.5vw,4.8rem)] font-black text-ink">
            Questions &amp; Subscription
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* FAQ */}
          <div className={cn("reveal", "lg:col-span-7")}>
            <p className="eyebrow mb-6">Frequently asked</p>
            <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`}>
                  <AccordionTrigger>
                    <span className="flex items-start gap-4">
                      <span className="folio mt-1.5 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {f.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <span className="block pl-10">{f.a}</span>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Subscribe */}
          <div className="reveal lg:col-span-5 lg:border-l lg:border-rule lg:pl-12">
            <Subscribe />
          </div>
        </div>
      </div>
    </section>
  )
}
