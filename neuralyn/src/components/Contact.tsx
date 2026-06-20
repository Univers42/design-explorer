import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckCircle2, Loader2 } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { AuroraBackground } from "./AuroraBackground"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Please tell us your name."
    if (!values.email.trim()) e.email = "An email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email doesn't look right."
    if (values.message.trim().length < 10)
      e.message = "Add a few more details (10+ characters)."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setStatus("loading")
    setTimeout(() => setStatus("done"), 1100)
  }

  const field =
    "mt-1.5 h-11 rounded-xl border-border bg-bg/50 text-fg placeholder:text-muted-foreground/70 focus-visible:ring-aurora-cyan/60"

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <AuroraBackground className="opacity-70" />
      <div className="relative z-10 mx-auto max-w-3xl px-5 md:px-10">
        <FadeUp className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-iridescent">
            Get in touch
          </p>
          <h2 className="glow-text text-4xl font-medium tracking-[-1px] md:text-5xl">
            Start your{" "}
            <span className="font-serif italic font-normal text-iridescent">
              aurora.
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us what you want to track. We'll spin up a workspace and reach
            out within one business day.
          </p>
        </FadeUp>

        <FadeUp delay={0.1} className="mt-10">
          <div className="holo-ring p-7 md:p-9">
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <CheckCircle2 className="size-14 text-aurora-lime" />
                  <h3 className="mt-4 text-xl font-semibold">
                    You're on the list, {values.name.split(" ")[0] || "friend"}.
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Your aurora workspace is being provisioned. We'll email{" "}
                    <span className="text-fg">{values.email}</span> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setValues({ name: "", email: "", message: "" })
                      setStatus("idle")
                    }}
                    className="mt-6 cursor-pointer rounded-full border border-border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={onSubmit}
                  noValidate
                  className="grid gap-5"
                >
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      className={field}
                      placeholder="Ada Lovelace"
                      value={values.name}
                      aria-invalid={!!errors.name}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, name: e.target.value }))
                      }
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Work email</Label>
                    <Input
                      id="email"
                      type="email"
                      className={field}
                      placeholder="ada@company.com"
                      value={values.email}
                      aria-invalid={!!errors.email}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, email: e.target.value }))
                      }
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message">What do you want to track?</Label>
                    <textarea
                      id="message"
                      rows={4}
                      className={
                        "mt-1.5 w-full rounded-xl border border-border bg-bg/50 px-3 py-2.5 text-sm text-fg outline-none transition-[box-shadow] placeholder:text-muted-foreground/70 focus-visible:ring-[3px] focus-visible:ring-aurora-cyan/60"
                      }
                      placeholder="Revenue, activation, churn forecasting…"
                      value={values.message}
                      aria-invalid={!!errors.message}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, message: e.target.value }))
                      }
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-destructive">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full btn-aurora px-8 py-3.5 text-base font-semibold disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-cyan/80"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="size-4.5 animate-spin" />
                        Provisioning…
                      </>
                    ) : (
                      "Claim my workspace"
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
