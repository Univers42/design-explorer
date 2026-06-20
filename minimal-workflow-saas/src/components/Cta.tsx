import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Check, ArrowRight, Loader2 } from "lucide-react"

export default function Cta() {
  const [email, setEmail] = useState("")
  const [team, setTeam] = useState("")
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const showError = touched && !emailValid

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setTouched(true)
    if (!emailValid || status === "loading") return
    setStatus("loading")
    setTimeout(() => setStatus("done"), 900)
  }

  return (
    <section id="cta" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="bento relative overflow-hidden p-8 shadow-[var(--bento-shadow-lg)] sm:p-12">
          {/* gradient wash + dotted texture inside the big tile */}
          <div
            className="pointer-events-none absolute inset-0 opacity-90"
            style={{
              background:
                "radial-gradient(40rem 24rem at 88% -10%, rgba(79,70,229,0.12), transparent 60%), radial-gradient(34rem 22rem at 4% 110%, rgba(5,150,105,0.12), transparent 60%)",
            }}
          />
          <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div>
              <span className="step-tag text-[color:var(--color-primary)]">
                // start in under a minute
              </span>
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.1] tracking-tight text-[var(--color-ink)] sm:text-4xl">
                Ship your first playbook today
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
                Join 3,100+ teams running their workflows on Script. No credit card —
                just a calmer way to document and train.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {["Free Solo tier", "No card required", "Cancel anytime"].map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-ink)]"
                  >
                    <Check className="size-4 text-[color:var(--color-accent)]" strokeWidth={3} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bento border-[var(--color-line)] bg-white/80 p-6 backdrop-blur-sm">
              <AnimatePresence mode="wait">
                {status === "done" ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-8 text-center"
                  >
                    <span className="grid size-14 place-items-center rounded-2xl bg-[var(--color-accent-soft)]">
                      <Check className="size-7 text-[color:var(--color-accent)]" strokeWidth={3} />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[var(--color-ink)]">
                      You're on the list
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[var(--color-ink-soft)]">
                      We sent a setup link to{" "}
                      <span className="font-semibold text-[var(--color-ink)]">{email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle")
                        setEmail("")
                        setTeam("")
                        setTouched(false)
                      }}
                      className="mt-5 cursor-pointer rounded-xl border border-[var(--color-line)] bg-white px-4 py-2 text-[13px] font-semibold text-[var(--color-ink)] transition-all hover:-translate-y-0.5"
                    >
                      Add another team
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={onSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="team"
                        className="mb-1.5 block text-[12px] font-semibold text-[var(--color-ink)]"
                      >
                        Team name
                      </label>
                      <input
                        id="team"
                        type="text"
                        value={team}
                        onChange={(e) => setTeam(e.target.value)}
                        placeholder="Orbit Ops"
                        className="w-full rounded-xl border border-[var(--color-line)] bg-white px-4 py-2.5 text-sm text-[var(--color-ink)] outline-none transition-all placeholder:text-[var(--color-ink-soft)]/60 focus:border-[color:var(--color-primary)] focus:ring-4 focus:ring-[color:var(--color-primary)]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-[12px] font-semibold text-[var(--color-ink)]"
                      >
                        Work email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => setTouched(true)}
                        placeholder="you@company.com"
                        aria-invalid={showError}
                        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[var(--color-ink)] outline-none transition-all placeholder:text-[var(--color-ink-soft)]/60 focus:ring-4 ${
                          showError
                            ? "border-red-400 focus:border-red-400 focus:ring-red-400/10"
                            : "border-[var(--color-line)] focus:border-[color:var(--color-primary)] focus:ring-[color:var(--color-primary)]/10"
                        }`}
                      />
                      {showError && (
                        <p className="mt-1.5 text-[12px] font-medium text-red-500">
                          Please enter a valid email address.
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[color:var(--color-primary)] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(79,70,229,0.8)] transition-all hover:-translate-y-0.5 hover:bg-[#443dd4] disabled:cursor-wait disabled:opacity-80"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          Setting up…
                        </>
                      ) : (
                        <>
                          Create my workspace
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-[11px] text-[var(--color-ink-soft)]">
                      By continuing you agree to our terms & privacy policy.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
