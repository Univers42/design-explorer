import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; team?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", team: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name"
    if (!values.email.trim()) e.email = "We need an email"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off"
    if (!values.team.trim()) e.team = "Roughly how big is the crew?"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (
    key: keyof typeof values,
    label: string,
    type = "text",
    placeholder = ""
  ) => (
    <div>
      <label htmlFor={key} className="mb-1.5 block text-xs font-medium text-white/75">
        {label}
      </label>
      <input
        id={key}
        type={type}
        value={values[key]}
        placeholder={placeholder}
        onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${key}-err` : undefined}
        className={cn(
          "w-full rounded-2xl border bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none backdrop-blur-md transition-colors focus:border-white/60 focus:bg-white/15",
          errors[key] ? "border-[#ff7ac2]" : "border-white/20"
        )}
      />
      {errors[key] && (
        <p id={`${key}-err`} className="mt-1 text-xs text-[#ff7ac2]">
          {errors[key]}
        </p>
      )}
    </div>
  )

  return (
    <section id="contact" className="px-4 py-20 sm:px-6">
      <div className="glass-strong relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] p-8 sm:p-12">
        <div
          className="aurora-blob"
          style={{
            width: 360,
            height: 360,
            top: "-30%",
            right: "-10%",
            background: "radial-gradient(circle, rgba(255,122,194,0.7), transparent 70%)",
          }}
        />
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#36e0d2]">
              Get started
            </span>
            <h2 className="mt-3 text-balance font-serif-display text-4xl text-white sm:text-5xl">
              Let the fog lift
            </h2>
            <p className="mt-4 text-white/75">
              Tell us about your crew and we'll set up a workspace tuned to how you
              already work. No card, no pressure.
            </p>
          </div>

          {sent ? (
            <div
              className="glass animate-fade-up flex flex-col items-center justify-center rounded-3xl p-8 text-center"
              role="status"
            >
              <CheckCircle2 className="h-12 w-12 text-[#36e0d2]" />
              <h3 className="mt-4 font-serif-display text-2xl text-white">
                You're on the list, {values.name.split(" ")[0]}!
              </h3>
              <p className="mt-2 text-sm text-white/75">
                We've sent a setup link to {values.email}. Welcome to the clear.
              </p>
              <button
                onClick={() => {
                  setSent(false)
                  setValues({ name: "", email: "", team: "" })
                }}
                className="mt-5 cursor-pointer rounded-full bg-white/12 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6">
              <div className="space-y-4">
                {field("name", "Your name", "text", "Alex Rivera")}
                {field("email", "Work email", "email", "alex@team.com")}
                {field("team", "Crew size", "text", "e.g. 8 people")}
              </div>
              <button
                type="submit"
                className="glass-sheen group mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0b1020] shadow-lg transition-transform hover:scale-[1.02]"
              >
                Create my workspace
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
