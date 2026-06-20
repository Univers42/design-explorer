import { useState } from "react"
import { Send, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Reveal } from "@/components/Reveal"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): boolean => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell us your name."
    if (!form.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email looks off."
    if (!form.message.trim()) e.message = "What are we making viral?"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true)
  }

  const set = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: ev.target.value }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  return (
    <section id="contact" className="bg-ink py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        {/* left: flat color-blocked pitch */}
        <Reveal>
          <span className="inline-block rounded-[2px] bg-buzz px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-ink">
            Free audit
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight text-paper sm:text-4xl md:text-5xl">
            Let's make your next post{" "}
            <span className="font-serif italic">impossible to scroll past</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-paper/70 sm:text-lg">
            Send us your handle and goals. We'll come back with three concrete reel ideas and a
            blunt take on what's holding your reach back — no charge.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { v: "24h", l: "Reply time" },
              { v: "Free", l: "Audit cost" },
              { v: "3", l: "Reel ideas" },
            ].map((x, i) => (
              <div
                key={x.l}
                className={`rounded-[2px] border-2 border-paper px-4 py-4 text-center ${
                  ["bg-flame", "bg-sky", "bg-mint"][i]
                } text-paper`}
              >
                <div className="text-2xl font-black leading-none">{x.v}</div>
                <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] opacity-90">
                  {x.l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* right: flat form on paper */}
        <Reveal delay={0.08}>
          <div className="rounded-[2px] border-2 border-paper bg-paper p-6 sm:p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <div className="grid size-16 place-items-center rounded-[2px] bg-mint text-paper">
                  <CheckCircle2 className="size-9" />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">
                  You're in the queue!
                </h3>
                <p className="mt-2 max-w-sm text-[15px] text-ink/70">
                  Thanks, {form.name.split(" ")[0] || "friend"}. A strategist will hit your inbox at{" "}
                  <span className="font-semibold text-ink">{form.email}</span> within 24 hours.
                </p>
                <Button
                  variant="ink"
                  className="mt-6"
                  onClick={() => {
                    setSent(false)
                    setForm({ name: "", email: "", message: "" })
                  }}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Your name</Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Jordan Rivers"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <p className="text-sm font-semibold text-flame">{errors.name}</p>}
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@brand.com"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <p className="text-sm font-semibold text-flame">{errors.email}</p>}
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="message">What do you want to go viral?</Label>
                  <textarea
                    id="message"
                    value={form.message}
                    onChange={set("message")}
                    rows={4}
                    placeholder="We're launching a new product and want our reels to actually get seen…"
                    aria-invalid={!!errors.message}
                    className="w-full resize-none rounded-[2px] border-2 border-ink bg-paper px-4 py-3 text-[15px] flat-t outline-none placeholder:text-ink/40 focus-visible:outline-3 focus-visible:outline-ink focus-visible:outline-offset-2 aria-invalid:border-flame"
                  />
                  {errors.message && (
                    <p className="text-sm font-semibold text-flame">{errors.message}</p>
                  )}
                </div>

                <Button type="submit" variant="flame" size="lg" className="w-full">
                  Get my free audit
                  <Send className="size-4" />
                </Button>
                <p className="text-center text-xs text-ink/50">
                  No spam, ever. We reply within one business day.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
