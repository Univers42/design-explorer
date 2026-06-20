import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Apple, CheckCircle2, Loader2, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Status = "idle" | "loading" | "done" | "error"

export function Cta() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [msg, setMsg] = useState("")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (status === "loading") return
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!ok) {
      setStatus("error")
      setMsg("Please enter a valid email address.")
      return
    }
    setStatus("loading")
    setMsg("")
    setTimeout(() => {
      setStatus("done")
      setMsg("You're on the list — check your inbox for your Mac download key.")
    }, 1100)
  }

  return (
    <section id="cta" className="relative px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="surface-metal shadow-float grain bezel-top relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-14">
          {/* orbiting depth accents */}
          <div className="pointer-events-none absolute inset-0">
            <div className="anim-orbit absolute left-1/2 top-1/2 size-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10" />
            <div
              className="absolute -left-20 top-0 size-72 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(255,215,0,0.18), transparent 70%)" }}
            />
            <div
              className="absolute -right-16 bottom-0 size-72 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(34,139,34,0.18), transparent 70%)" }}
            />
          </div>

          <div className="relative">
            <span className="surface-glass shadow-press mx-auto inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
              <Apple className="size-4 text-silver-2" />
              <span className="text-xs font-semibold text-silver-2">macOS · iOS · Web</span>
            </span>
            <h2 className="font-display mx-auto mt-6 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              <span className="text-chrome">Give your inbox</span>{" "}
              <span className="text-gilded">dimension.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-silver/65">
              Drop your email and we'll send a download key plus 30 days of Pro,
              on the house.
            </p>

            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="surface-glass shadow-extrude mx-auto mt-8 flex max-w-md items-center gap-3 rounded-2xl px-5 py-4 text-left"
                >
                  <CheckCircle2 className="size-6 shrink-0 text-emerald" />
                  <p className="text-sm text-silver-2">{msg}</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={submit}
                  noValidate
                  className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-silver/40" />
                    <Input
                      type="email"
                      inputMode="email"
                      aria-label="Email address"
                      aria-invalid={status === "error"}
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (status === "error") setStatus("idle")
                      }}
                      className="pl-10"
                    />
                  </div>
                  <Button type="submit" size="lg" disabled={status === "loading"} className="shrink-0">
                    {status === "loading" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      "Get my key"
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>

            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-sm font-medium text-[#ff8da1]"
              >
                {msg}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
