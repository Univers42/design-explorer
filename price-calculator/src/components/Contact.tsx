import { useState } from "react"
import { Check } from "lucide-react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

interface Errors {
  name?: string
  email?: string
  project?: string
}

const fieldBase =
  "h-14 w-full border-b-2 border-line-soft bg-transparent px-1 text-base outline-none transition-colors placeholder:text-muted-2 focus:border-ink"

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", project: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): boolean => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Tell us who you are."
    if (!form.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "That email doesn't look right."
    if (!form.project.trim()) e.project = "A line about the project, please."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true)
  }

  return (
    <section id="contact" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4">
          {/* left statement */}
          <div className="col-span-12 border-line-soft py-10 md:py-16 lg:col-span-5 lg:border-r lg:pr-10">
            <span className="kicker">Start a project</span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
              Got your
              <br />
              number?
              <br />
              <span className="text-accent">Let's build.</span>
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-muted">
              Send your estimate over. We'll return a one-page scope sheet matching
              it to the cent within one business day.
            </p>
            <div className="mt-8 flex flex-col gap-2 font-mono text-sm">
              <a
                href="mailto:hello@grid.studio"
                className="cursor-pointer text-ink underline-offset-4 hover:text-accent hover:underline"
              >
                hello@grid.studio
              </a>
              <span className="text-muted">Berlin · Remote worldwide</span>
            </div>
          </div>

          {/* form / success */}
          <div className="col-span-12 py-10 md:py-16 lg:col-span-7 lg:pl-12">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex h-full flex-col justify-center border border-ink p-10"
              >
                <span className="grid h-14 w-14 place-items-center bg-accent text-accent-ink">
                  <Check className="size-7" strokeWidth={3} />
                </span>
                <h3 className="mt-6 text-3xl font-bold tracking-tight">
                  Estimate received.
                </h3>
                <p className="mt-3 max-w-md text-base text-muted">
                  Thanks, {form.name.split(" ")[0] || "there"} — your scope sheet is
                  on its way to {form.email}. Expect it within one business day.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setForm({ name: "", email: "", project: "" })
                  }}
                  className="mt-8 inline-flex h-12 w-fit cursor-pointer items-center border border-ink px-6 font-medium transition-colors hover:bg-ink hover:text-paper"
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-8">
                <div>
                  <label
                    htmlFor="name"
                    className="kicker mb-3 block"
                  >
                    01 — Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Jane Müller"
                    className={cn(fieldBase, errors.name && "border-accent")}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="mt-2 font-mono text-xs text-accent">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="kicker mb-3 block">
                    02 — Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="jane@studio.com"
                    className={cn(fieldBase, errors.email && "border-accent")}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="mt-2 font-mono text-xs text-accent">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="project" className="kicker mb-3 block">
                    03 — Project
                  </label>
                  <textarea
                    id="project"
                    rows={3}
                    value={form.project}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, project: e.target.value }))
                    }
                    placeholder="A 9-page marketing site, design + build, within 14 days…"
                    className={cn(
                      "w-full resize-none border-b-2 border-line-soft bg-transparent px-1 py-2 text-base outline-none transition-colors placeholder:text-muted-2 focus:border-ink",
                      errors.project && "border-accent"
                    )}
                    aria-invalid={!!errors.project}
                  />
                  {errors.project && (
                    <p className="mt-2 font-mono text-xs text-accent">
                      {errors.project}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex h-14 w-full cursor-pointer items-center justify-center bg-ink text-base font-medium text-paper transition-colors hover:bg-accent sm:w-fit sm:px-10"
                >
                  Send my estimate →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
