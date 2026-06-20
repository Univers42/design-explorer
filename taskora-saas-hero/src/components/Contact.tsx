import { useState, type FormEvent } from "react"
import { Check, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; team?: string }

const TEAM_SIZES = ["1–10", "11–50", "51–200", "200+"]

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [team, setTeam] = useState("")

  function validate(form: HTMLFormElement): Errors {
    const data = new FormData(form)
    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const next: Errors = {}
    if (name.length < 2) next.name = "Please enter your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter a valid work email."
    if (!team) next.team = "Select a team size."
    return next
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = validate(e.currentTarget)
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      e.currentTarget.reset()
      setTeam("")
    }
  }

  return (
    <section id="contact" className="ink-panel py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Left — pitch */}
          <div className="md:col-span-5">
            <span className="label text-accent">06 — Get Started</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-swiss text-white sm:text-4xl md:text-5xl">
              Book a free demo.
            </h2>
            <p className="mt-5 max-w-sm text-white/60">
              See Taskora mapped to your workflow in 30 minutes. No slides, no
              fluff — just your team's work, organized.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Tailored to your workflow",
                "No credit card required",
                "Migration handled for you",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm text-white/75">
                  <span className="grid size-5 place-items-center bg-accent">
                    <Check className="size-3 text-white" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — form */}
          <div className="md:col-span-7">
            {sent ? (
              <div
                role="status"
                className="flex h-full min-h-[320px] flex-col items-start justify-center border border-white/20 bg-white/[0.03] p-10"
              >
                <span className="grid size-12 place-items-center bg-accent">
                  <Check className="size-6 text-white" />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold tracking-swiss text-white">
                  Request received.
                </h3>
                <p className="mt-2 max-w-md text-white/60">
                  Thanks — a Taskora specialist will reach out within one business
                  day to schedule your demo.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="label mt-8 cursor-pointer border border-white/25 px-5 py-3 text-white/80 transition-colors hover:border-white hover:text-white"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2"
              >
                <Field
                  label="Full name"
                  name="name"
                  placeholder="Jane Müller"
                  error={errors.name}
                />
                <Field
                  label="Work email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                  error={errors.email}
                />

                {/* Team size — sharp segmented control */}
                <div className="bg-ink p-5 sm:col-span-2">
                  <label className="label text-white/55">Team size</label>
                  <div className="mt-3 grid grid-cols-4 gap-px border border-white/15 bg-white/15">
                    {TEAM_SIZES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          setTeam(s)
                          setErrors((e) => ({ ...e, team: undefined }))
                        }}
                        className={cn(
                          "label cursor-pointer px-2 py-3 transition-colors",
                          team === s
                            ? "bg-accent text-white"
                            : "bg-ink text-white/70 hover:bg-white/5"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {errors.team && (
                    <p className="label mt-2 text-accent">{errors.team}</p>
                  )}
                </div>

                <div className="bg-ink p-5 sm:col-span-2">
                  <label className="label text-white/55" htmlFor="msg">
                    Anything we should know? (optional)
                  </label>
                  <textarea
                    id="msg"
                    name="message"
                    rows={3}
                    placeholder="Tell us about your team's workflow…"
                    className="mt-3 w-full resize-none border border-white/15 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="bg-ink p-5 sm:col-span-2">
                  <button
                    type="submit"
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-white px-7 py-4 text-sm font-bold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#e8401e]"
                  >
                    Request my demo
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  error?: string
}) {
  return (
    <div className="bg-ink p-5">
      <label className="label text-white/55" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={cn(
          "mt-3 w-full border bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none",
          error ? "border-accent" : "border-white/15 focus:border-accent"
        )}
      />
      {error && <p className="label mt-2 text-accent">{error}</p>}
    </div>
  )
}
