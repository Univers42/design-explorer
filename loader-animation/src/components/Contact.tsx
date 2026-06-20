import { useState, type FormEvent } from "react"
import { Check, Loader2, Send } from "lucide-react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; project?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", project: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")

  const validate = () => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us who is asking."
    if (!values.email.trim()) e.email = "We need an address to reply to."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email does not look right."
    if (!values.project.trim()) e.project = "A line about your project helps."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus("sending")
    setTimeout(() => setStatus("done"), 1100)
  }

  const field = (
    name: keyof typeof values,
    label: string,
    type = "text",
    textarea = false
  ) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-wider text-parchment/70">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          rows={4}
          value={values[name]}
          onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
          aria-invalid={!!errors[name]}
          className="parchment inset-well w-full resize-none rounded-xl px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-soft/50"
          placeholder="A loader for a fintech onboarding flow…"
        />
      ) : (
        <input
          id={name}
          type={type}
          value={values[name]}
          onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
          aria-invalid={!!errors[name]}
          className="parchment inset-well w-full rounded-xl px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-soft/50"
          placeholder={type === "email" ? "you@studio.com" : "Ada Lovelace"}
        />
      )}
      {errors[name] && <span className="text-xs font-medium text-[#d98a6a]">{errors[name]}</span>}
    </div>
  )

  return (
    <section id="contact" className="px-3 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="leather grain raise stitch rounded-tactile p-7 md:p-12">
          <Reveal>
            <div className="mb-8 text-center">
              <span className="brushed inset-well mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-leather-dark">
                Get early access
              </span>
              <h2 className="emboss-brass font-serif text-3xl italic text-brass-light md:text-5xl">
                Commission a loader
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-parchment/75">
                Tell us about your product and we will send you the kit plus a
                loader tuned to your brand.
              </p>
            </div>
          </Reveal>

          {status === "done" ? (
            <Reveal>
              <div className="parchment inset-well flex flex-col items-center gap-3 rounded-2xl px-6 py-12 text-center">
                <span className="brass bevel-brass flex h-14 w-14 items-center justify-center rounded-full text-walnut">
                  <Check className="size-7" />
                </span>
                <h3 className="font-serif text-2xl italic text-leather-dark">
                  On its way, {values.name.split(" ")[0] || "friend"}.
                </h3>
                <p className="max-w-sm text-sm text-ink-soft">
                  Check {values.email} — your kit and a personal note from the
                  workshop will land within a day.
                </p>
                <button
                  onClick={() => {
                    setValues({ name: "", email: "", project: "" })
                    setStatus("idle")
                  }}
                  className="brass bevel-brass tactile mt-2 cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold text-walnut engrave-light"
                >
                  Send another
                </button>
              </div>
            </Reveal>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {field("name", "Your name")}
                {field("email", "Email", "email")}
              </div>
              {field("project", "Your project", "text", true)}
              <button
                type="submit"
                disabled={status === "sending"}
                className={cn(
                  "brass bevel-brass tactile flex cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-bold text-walnut engrave-light",
                  status === "sending" && "opacity-80"
                )}
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-5 animate-spin" />
                    Winding up…
                  </>
                ) : (
                  <>
                    <Send className="size-5" />
                    Send my kit
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
