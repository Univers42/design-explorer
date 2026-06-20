import { useState } from "react"
import { CheckCircle2, Send } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data"

type Errors = { name?: string; email?: string; msg?: string }

export default function FaqContact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [msg, setMsg] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email."
    if (msg.trim().length < 10) e.msg = "A little more detail, please (10+ chars)."
    return e
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    "w-full rounded-xl border border-line bg-bg px-4 py-3 font-mono text-sm text-fg outline-none transition-colors placeholder:text-faint focus:border-acid focus:ring-2 focus:ring-acid/30"

  return (
    <section id="faq" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:px-10 md:py-32">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* FAQ */}
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
            # docs · faq
          </span>
          <h2 className="mt-4 font-mono text-[clamp(2rem,5vw,3.2rem)] font-extrabold tracking-tighter">
            Questions, answered.
          </h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-line"
              >
                <AccordionTrigger
                  data-cursor="hover"
                  className="font-mono text-base font-semibold text-fg hover:no-underline"
                >
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact form */}
        <div id="contact" className="panel scroll-mt-28 p-7 md:p-9">
          {sent ? (
            <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="size-14 text-acid" />
              <h3 className="mt-5 font-mono text-2xl font-extrabold">
                Request received
              </h3>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Thanks {name.split(" ")[0] || "there"} — a platform engineer will
                reach out at {email} within one business day.
              </p>
              <button
                type="button"
                data-magnetic
                onClick={() => {
                  setSent(false)
                  setName("")
                  setEmail("")
                  setMsg("")
                  setErrors({})
                }}
                className="mt-7 rounded-full liquid-glass px-6 py-2.5 font-mono text-sm font-semibold"
              >
                Send another
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit}>
              <h3 className="font-mono text-2xl font-extrabold tracking-tight">
                Book a portal walkthrough
              </h3>
              <p className="mt-2 text-sm text-muted">
                See your own catalog wired up live. No slides — just the cursor.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-faint">
                    Name
                  </label>
                  <input
                    id="name"
                    data-cursor="text"
                    className={field}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-xs text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-faint">
                    Work email
                  </label>
                  <input
                    id="email"
                    type="email"
                    data-cursor="text"
                    className={field}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ada@yourco.dev"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-xs text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="msg" className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-faint">
                    What's your stack?
                  </label>
                  <textarea
                    id="msg"
                    data-cursor="text"
                    rows={4}
                    className={`${field} resize-none`}
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="~40 services, Go + TS, scattered docs..."
                    aria-invalid={!!errors.msg}
                  />
                  {errors.msg && (
                    <p className="mt-1.5 font-mono text-xs text-destructive">
                      {errors.msg}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                data-magnetic
                className="scan mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-acid px-6 py-3.5 font-mono text-sm font-bold text-bg shadow-[0_0_30px_rgba(173,255,47,0.4)] transition-shadow hover:shadow-[0_0_50px_rgba(173,255,47,0.65)]"
              >
                Request walkthrough
                <Send className="size-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
