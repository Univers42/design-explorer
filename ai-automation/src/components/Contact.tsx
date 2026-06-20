import { useState } from "react"
import { motion } from "motion/react"
import { ArrowUp, Check, Sparkles } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { StreamingText } from "./StreamingText"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

function validate(values: { name: string; email: string; message: string }): Errors {
  const e: Errors = {}
  if (!values.name.trim()) e.name = "Tell us who you are."
  if (!values.email.trim()) e.email = "We need an email to reply."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    e.email = "That email looks off."
  if (!values.message.trim()) e.message = "Describe the workflow to automate."
  return e
}

/** Connect — a conversational "brief the agent" form with validation + a
 *  streaming success reply (AI-Native acknowledgement). */
export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof values) => (
    ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate(values)
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    "w-full rounded-xl border border-[--color-line-strong] bg-[--color-surface-2] px-4 py-3 text-sm text-[--color-ink] placeholder:text-[--color-faint] outline-none transition-colors focus:border-[--color-ai]"

  return (
    <section id="connect" className="relative border-t border-[--color-line] py-24 sm:py-32">
      <div className="ai-aurora absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <FadeUp>
            <span className="mono-eyebrow">// connect</span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[--color-ink]">
              Brief the agent.
              <br />
              We'll ship the flow.
            </h2>
          </FadeUp>
          <FadeUp delay={0.14}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[--color-muted]">
              Tell us one process that drains your week. You'll get a working
              automation plan within two business days — no slides, just a build.
            </p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="mt-8 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[--color-muted]">
              <span className="status-ring inline-block h-2 w-2 rounded-full bg-[--color-ok]" />
              Avg. first response · under 6 hours
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.18} y={28}>
          <div className="ai-glass rounded-[20px] p-6 shadow-[var(--shadow-soft)] sm:p-7">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[340px] flex-col items-center justify-center text-center"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[--color-ai-soft] text-[--color-ok]">
                  <Check className="size-7" strokeWidth={2.4} />
                </span>
                <div className="bubble-ai mt-6 max-w-sm px-5 py-4 text-left">
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <Sparkles className="size-3 text-[--color-ai-2]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[--color-faint]">
                      cognitra
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[--color-ink]">
                    <StreamingText
                      text={`Got it, ${values.name.split(" ")[0] || "there"} — your brief is queued. An agent is already drafting a plan. Expect a reply at ${values.email} within two business days.`}
                      speed={14}
                    />
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", message: "" })
                  }}
                  className="mt-6 cursor-pointer font-mono text-[11px] uppercase tracking-[0.14em] text-[--color-muted] underline-offset-4 hover:text-[--color-ink] hover:underline"
                >
                  Send another brief
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                <div className="mb-1 flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-[--color-ai-soft] text-[--color-ai-2]">
                    <Sparkles className="size-3.5" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[--color-muted]">
                    New agent brief
                  </span>
                </div>

                <div>
                  <input
                    className={cn(field, errors.name && "border-red-400/70")}
                    placeholder="Your name"
                    value={values.name}
                    onChange={set("name")}
                    aria-invalid={!!errors.name}
                    aria-label="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    className={cn(field, errors.email && "border-red-400/70")}
                    placeholder="Work email"
                    value={values.email}
                    onChange={set("email")}
                    aria-invalid={!!errors.email}
                    aria-label="Work email"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <textarea
                    rows={4}
                    className={cn(field, "resize-none", errors.message && "border-red-400/70")}
                    placeholder="Which workflow should the agent take over?"
                    value={values.message}
                    onChange={set("message")}
                    aria-invalid={!!errors.message}
                    aria-label="Workflow to automate"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[--color-ai] px-7 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-white transition-transform hover:scale-[1.02] active:scale-95"
                  style={{ boxShadow: "var(--shadow-ai)" }}
                >
                  Send to agent
                  <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
