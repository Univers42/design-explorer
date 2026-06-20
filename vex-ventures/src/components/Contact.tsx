import { useState } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Reveal } from "./Reveal"

type Errors = { name?: string; email?: string; message?: string }

function validate(values: { name: string; email: string; message: string }): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = "We need a name to scrawl back to."
  if (!values.email.trim()) {
    errors.email = "Drop an email so we can reach you."
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "That email looks a little off."
  }
  if (!values.message.trim()) {
    errors.message = "Tell us what you're building."
  } else if (values.message.trim().length < 10) {
    errors.message = "A few more words — give us the gist."
  }
  return errors
}

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) {
      setSent(true)
    }
  }

  function field(name: keyof typeof values, label: string, type = "text") {
    const isTextarea = name === "message"
    const common =
      "w-full rounded-md border-2 border-marker bg-paper px-4 py-3 font-mono text-sm text-marker placeholder:text-pencil/50 outline-none focus:border-redink"
    return (
      <div>
        <label
          htmlFor={name}
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-kraft-deep"
        >
          {label}
        </label>
        {isTextarea ? (
          <textarea
            id={name}
            rows={4}
            value={values[name]}
            onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
            aria-invalid={!!errors[name]}
            className={common + " resize-none"}
            placeholder="A napkin sketch is fine."
          />
        ) : (
          <input
            id={name}
            type={type}
            value={values[name]}
            onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
            aria-invalid={!!errors[name]}
            className={common}
            placeholder={type === "email" ? "you@studio.co" : "First name"}
          />
        )}
        {errors[name] && (
          <p className="mt-1.5 font-mono text-xs text-redink">{errors[name]}</p>
        )}
      </div>
    )
  }

  return (
    <section id="contact" className="relative scroll-mt-20 px-6 py-20 md:px-12 lg:px-16 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-kraft-deep">
            Start a chat
          </span>
          <h2 className="font-hand mt-3 text-4xl font-bold leading-[1.05] text-marker md:text-5xl lg:text-6xl">
            Pitch us the{" "}
            <span className="highlight">unfinished</span> thing.
          </h2>
          <p className="mt-5 max-w-md text-lg text-pencil">
            No deck required. Tell us what you're building and why you can't stop
            thinking about it. We read every note ourselves.
          </p>
          <div className="mt-8 inline-block rot-2 border-2 border-dashed border-marker bg-paper-2 px-5 py-3 font-mono text-sm text-pencil">
            hello@vex.studio · reply within 48h
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="ink-box shadow-kraft relative bg-paper p-7">
            <span className="tape rot-3 -right-4 -top-4" aria-hidden />
            {sent ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="size-14 text-redink" strokeWidth={2.5} />
                <h3 className="font-hand mt-4 text-3xl font-bold text-marker">
                  Got it. We're on it.
                </h3>
                <p className="mt-2 max-w-xs text-pencil">
                  Thanks, {values.name.split(" ")[0] || "friend"} — your note
                  landed on the right desk. We'll scrawl back within 48 hours.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", message: "" })
                  }}
                  className="mt-6 cursor-pointer rounded-lg border-2 border-marker px-5 py-2 font-mono text-sm font-bold text-marker transition-transform hover:-translate-y-0.5"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                {field("name", "Your name")}
                {field("email", "Email", "email")}
                {field("message", "What are you building?")}
                <button
                  type="submit"
                  className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-marker bg-marker px-6 py-3.5 font-mono text-sm font-bold text-paper transition-transform hover:-translate-y-0.5"
                >
                  Send it raw
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
