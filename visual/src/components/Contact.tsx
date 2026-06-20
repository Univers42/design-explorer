import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Reveal } from "./Reveal"
import { SplitText } from "./SplitText"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; brief?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", brief: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us who's asking."
    if (!values.email.trim()) e.email = "We need a reply-to."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "That email looks off."
    if (!values.brief.trim()) e.brief = "Give us one line on the project."
    else if (values.brief.trim().length < 8) e.brief = "A little more detail, please."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const set = (k: keyof typeof values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  return (
    <section id="contact" className="relative border-t border-line bg-ink-2 py-24 md:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-2">
        <div>
          <span className="kicker text-accent">Start a project</span>
          <h2 className="section-title mt-4">
            <SplitText text="LET'S" className="text-fill-kinetic" />
            <br />
            <SplitText text="MAKE IT" baseDelay={0.25} />
            <br />
            <span className="text-outline-accent">
              <SplitText text="MOVE." baseDelay={0.5} />
            </span>
          </h2>
          <Reveal>
            <p className="mt-6 max-w-md font-body text-paper-dim">
              Drop the brief. We'll come back within one working day with a direction,
              a timeline, and a four-second loop to prove we get it.
            </p>
            <p className="mt-6 font-mono text-sm text-paper/80">
              hello@visual.studio
            </p>
          </Reveal>
        </div>

        <Reveal>
          {sent ? (
            <div className="flex h-full min-h-[320px] flex-col items-start justify-center border-2 border-accent bg-ink p-10">
              <CheckCircle2 size={44} className="text-accent" />
              <h3 className="mt-6 font-display text-3xl font-bold uppercase tracking-tight">
                Brief received.
              </h3>
              <p className="mt-3 font-body text-paper-dim">
                Thanks, {values.name.split(" ")[0] || "friend"}. Your words are already in motion —
                expect a reply at {values.email} within a day.
              </p>
              <button
                onClick={() => {
                  setSent(false)
                  setValues({ name: "", email: "", brief: "" })
                }}
                className="mt-7 cursor-pointer border-2 border-paper px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:bg-paper hover:text-ink"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6 border-2 border-line bg-ink p-7 md:p-9">
              <Field label="Name" error={errors.name}>
                <input
                  value={values.name}
                  onChange={set("name")}
                  placeholder="Jordan Vale"
                  className={inputCls(!!errors.name)}
                  aria-invalid={!!errors.name}
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  value={values.email}
                  onChange={set("email")}
                  placeholder="you@studio.com"
                  className={inputCls(!!errors.email)}
                  aria-invalid={!!errors.email}
                />
              </Field>
              <Field label="The brief" error={errors.brief}>
                <textarea
                  value={values.brief}
                  onChange={set("brief")}
                  rows={4}
                  placeholder="We're launching a record label and the name has to move…"
                  className={cn(inputCls(!!errors.brief), "resize-none")}
                  aria-invalid={!!errors.brief}
                />
              </Field>
              <button
                type="submit"
                className="group inline-flex cursor-pointer items-center justify-center gap-2 border-2 border-paper bg-accent px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-y-0.5"
              >
                Send the brief
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="label">{label}</span>
      {children}
      {error && <span className="font-mono text-xs text-[var(--color-accent-2)]">{error}</span>}
    </label>
  )
}

function inputCls(invalid: boolean) {
  return cn(
    "w-full border-2 bg-ink-2 px-4 py-3 font-body text-paper placeholder:text-paper-dim/60 outline-none transition-colors",
    invalid ? "border-[var(--color-accent-2)]" : "border-line focus:border-accent"
  )
}
