import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; team?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", team: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name."
    if (!values.email.trim()) e.email = "We need an email to reach you."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "That email looks off."
    if (!values.team.trim()) e.team = "What's your team called?"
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

  const field = (
    name: keyof typeof values,
    label: string,
    type = "text",
    placeholder = ""
  ) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs uppercase tracking-wider text-white/45">
        {label}
      </label>
      <input
        id={name}
        type={type}
        value={values[name]}
        placeholder={placeholder}
        onChange={(e) => {
          setValues((v) => ({ ...v, [name]: e.target.value }))
          if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
        }}
        aria-invalid={!!errors[name]}
        className={cn(
          "w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-all focus:bg-white/[0.08] focus:ring-2",
          errors[name]
            ? "border-destructive/60 focus:ring-destructive/40"
            : "border-white/10 focus:border-primary/50 focus:ring-primary/30"
        )}
      />
      <AnimatePresence>
        {errors[name] && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-xs text-destructive"
          >
            {errors[name]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )

  return (
    <section id="start" className="relative overflow-hidden bg-[#070a12] py-24 sm:py-28">
      <div className="aurora aurora-2 opacity-30" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="glass-panel grid overflow-hidden rounded-3xl lg:grid-cols-2">
            {/* Pitch */}
            <div className="relative flex flex-col justify-center bg-gradient-to-br from-primary/20 via-transparent to-accent/15 p-8 sm:p-10">
              <span className="text-xs uppercase tracking-[0.25em] text-accent/90">Start today</span>
              <h2 className="mt-4 text-3xl font-light leading-tight tracking-tight text-white sm:text-4xl">
                Put your team
                <br />
                <span className="text-motion-gradient">in motion.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
                Create your workspace in under a minute. No credit card — just the smoothest start your team has ever had.
              </p>
              <ul className="mt-6 space-y-2.5">
                {["Free Starter plan", "Setup in 60 seconds", "Cancel anytime"].map((li) => (
                  <li key={li} className="flex items-center gap-2.5 text-sm text-white/70">
                    <CheckCircle2 size={15} className="text-accent" />
                    {li}
                  </li>
                ))}
              </ul>
            </div>

            {/* Form / success */}
            <div className="p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {status === "done" ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex h-full flex-col items-center justify-center py-10 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="mb-5 flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent"
                    >
                      <CheckCircle2 size={30} className="text-white" />
                    </motion.div>
                    <h3 className="text-xl font-light text-white">You're in, {values.name.split(" ")[0]}!</h3>
                    <p className="mt-2 max-w-xs text-sm text-white/55">
                      Your Slate workspace for{" "}
                      <span className="text-white/80">{values.team}</span> is spinning up. Check {values.email} for the magic link.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setValues({ name: "", email: "", team: "" })
                        setStatus("idle")
                      }}
                      className="mt-6 cursor-pointer text-sm text-accent underline-offset-4 hover:underline"
                    >
                      Create another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={onSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    {field("name", "Your name", "text", "Ada Lovelace")}
                    {field("email", "Work email", "email", "ada@studio.com")}
                    {field("team", "Team name", "text", "Difference Engine")}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-3.5 text-sm font-normal text-white transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-wait disabled:opacity-80"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Spinning up…
                        </>
                      ) : (
                        <>
                          Create my workspace
                          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-xs text-white/35">
                      By continuing you agree to the calm-by-default motion policy.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
