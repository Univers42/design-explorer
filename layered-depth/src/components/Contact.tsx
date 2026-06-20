import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Check, Loader2, ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = Partial<Record<"name" | "email" | "project", string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")
  const [errors, setErrors] = useState<Errors>({})

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const project = String(data.get("project") ?? "").trim()

    const next: Errors = {}
    if (name.length < 2) next.name = "Please tell us your name."
    if (!EMAIL_RE.test(email)) next.email = "Enter a valid email address."
    if (project.length < 10)
      next.project = "A sentence or two about the project, please."

    setErrors(next)
    if (Object.keys(next).length > 0) return

    setStatus("sending")
    window.setTimeout(() => {
      setStatus("done")
      form.reset()
    }, 1100)
  }

  return (
    <section id="contact" className="relative border-t border-white/10 py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 text-xs tracking-[0.4em] text-brass uppercase">
            <span className="h-px w-10 bg-brass/60" />
            Enquire
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.04] text-balance text-bone">
            Begin a conversation.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-bone/65">
            We take on a small number of commissions each year. Tell us about
            your site and ambition — every enquiry reaches a partner directly.
          </p>

          <dl className="mt-10 space-y-4 text-sm">
            <div className="flex items-center gap-4">
              <dt className="w-24 shrink-0 tracking-[0.2em] text-brass/80 uppercase">
                Studio
              </dt>
              <dd className="text-bone/75">Rua das Janelas Verdes 12, Lisbon</dd>
            </div>
            <div className="flex items-center gap-4">
              <dt className="w-24 shrink-0 tracking-[0.2em] text-brass/80 uppercase">
                Email
              </dt>
              <dd>
                <a
                  href="mailto:studio@qelora.archi"
                  className="text-bone/75 underline-offset-4 transition-colors hover:text-brass hover:underline"
                >
                  studio@qelora.archi
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-4">
              <dt className="w-24 shrink-0 tracking-[0.2em] text-brass/80 uppercase">
                Phone
              </dt>
              <dd className="text-bone/75">+351 211 994 020</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative rounded-lg border border-white/10 bg-[#13100d] p-7 sm:p-9">
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[360px] flex-col items-center justify-center text-center"
                >
                  <span className="grid size-14 place-items-center rounded-full border border-brass/50 bg-brass/10 text-brass">
                    <Check className="size-7" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-bone">
                    Enquiry received.
                  </h3>
                  <p className="mt-3 max-w-xs text-bone/60">
                    Thank you — a partner will be in touch within two working
                    days.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 cursor-pointer text-sm tracking-wide text-brass underline-offset-4 transition-colors hover:text-brass-soft hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded-sm"
                  >
                    Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-bone/80">
                      Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      className="h-11 border-white/15 bg-[#0e0c0a] text-bone placeholder:text-bone/35"
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-bone/80">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@studio.com"
                      aria-invalid={!!errors.email}
                      className="h-11 border-white/15 bg-[#0e0c0a] text-bone placeholder:text-bone/35"
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="project" className="text-bone/80">
                      About the project
                    </Label>
                    <textarea
                      id="project"
                      name="project"
                      rows={4}
                      placeholder="Location, scale, ambition, timeline…"
                      aria-invalid={!!errors.project}
                      className="w-full rounded-md border border-white/15 bg-[#0e0c0a] px-3 py-2.5 text-sm text-bone placeholder:text-bone/35 transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40 aria-invalid:border-destructive"
                    />
                    {errors.project && (
                      <p className="text-xs text-destructive">
                        {errors.project}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-brass text-sm font-medium tracking-wide text-ink transition-all hover:bg-brass-soft disabled:cursor-not-allowed disabled:opacity-70 focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-[#13100d] focus-visible:outline-none"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send enquiry
                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
