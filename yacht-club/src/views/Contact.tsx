import { useState, type FormEvent, type ReactNode } from "react"
import { motion } from "motion/react"
import { Check, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/SectionHeader"

function Field({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label
        htmlFor={id}
        className="font-geist text-xs uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </Label>
      {children}
    </div>
  )
}

const fieldClass =
  "h-11 rounded-lg border-input bg-white/5 focus-visible:border-gold/60 focus-visible:ring-gold/20"

export function Contact({ subject }: { subject?: string }) {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <SectionHeader
        eyebrow="Contact"
        title="Begin the voyage"
        intro="Tell us where you'd like the horizon to be. Our concierge replies within one business day."
      />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-xl">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-gold/40 bg-card/50 p-10 backdrop-blur-md"
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Check className="size-6" />
              </div>
              <h3 className="mt-5 text-3xl">Message received</h3>
              <p className="mt-2 normal-case leading-relaxed tracking-wide text-foreground/70">
                Thank you — our concierge will be in touch shortly to chart your
                next adventure.
              </p>
              <Button
                onClick={() => setSent(false)}
                variant="outline"
                className="mt-6 h-11 cursor-pointer rounded-full border-foreground/30 bg-transparent px-6 tracking-[0.15em] hover:bg-foreground/10 hover:text-foreground"
              >
                Send another
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              {subject && (
                <div className="rounded-lg border border-gold/30 bg-gold/[0.06] px-4 py-3 font-geist text-xs normal-case tracking-wide text-gold">
                  Re: {subject}
                </div>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Full name">
                  <Input
                    id="name"
                    required
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </Field>
                <Field id="email" label="Email">
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="you@email.com"
                    className={fieldClass}
                  />
                </Field>
                <Field id="date" label="Preferred date">
                  <Input id="date" type="date" className={fieldClass} />
                </Field>
                <Field id="party" label="Guests">
                  <Input
                    id="party"
                    type="number"
                    min={1}
                    defaultValue={2}
                    className={fieldClass}
                  />
                </Field>
              </div>
              <Field id="message" label="Message">
                <Textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us about the voyage you have in mind…"
                  className="rounded-lg border-input bg-white/5 focus-visible:border-gold/60 focus-visible:ring-gold/20"
                />
              </Field>
              <Button
                type="submit"
                className="h-12 cursor-pointer rounded-full px-8 tracking-[0.18em]"
              >
                Send enquiry
                <ArrowRight />
              </Button>
            </form>
          )}
        </div>

        <aside className="space-y-8">
          {[
            ["Clubhouse", "Port Hercule\nQuai Antoine 1er\n98000 Monaco"],
            ["Concierge", "concierge@maris.club\n+377 00 00 00"],
            ["Hours", "Mon–Sun\n07:00 — 22:00 CET"],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="font-geist text-xs uppercase tracking-[0.25em] text-gold">
                {label}
              </p>
              <p className="mt-2 whitespace-pre-line font-geist text-sm normal-case leading-relaxed tracking-wide text-foreground/70">
                {value}
              </p>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}
