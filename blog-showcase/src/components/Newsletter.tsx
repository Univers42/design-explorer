import { useState } from "react"
import { motion } from "motion/react"
import { CheckCircle2, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FadeUp } from "@/components/FadeUp"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!ok) {
      setError("Please enter a valid email so we can grow your inbox.")
      return
    }
    setError("")
    setSent(true)
  }

  return (
    <section id="newsletter" className="px-5 py-20">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <div className="cell-surface glow-edge relative overflow-hidden rounded-pod p-8 text-center md:p-14">
            <span
              aria-hidden
              className="morph absolute -left-16 -top-16 size-64 bg-chloro/15 blur-3xl"
            />
            <span
              aria-hidden
              className="morph absolute -bottom-20 -right-16 size-64 bg-bloom/15 blur-3xl [animation-delay:4s]"
            />

            <div className="relative">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-chloro/15 text-chloro breathe">
                <Leaf className="size-7" />
              </span>
              <h2 className="mt-6 font-display text-3xl font-medium tracking-[-0.02em] text-sap md:text-5xl">
                Let it grow on you
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base font-medium leading-relaxed text-fern">
                One slow, living letter a month — new essays, behind-the-lens
                notes, and the light I'm chasing. No noise.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
                  className="mx-auto mt-9 flex max-w-md items-center justify-center gap-3 rounded-cell border border-chloro/40 bg-chloro/10 px-6 py-5 text-spore"
                  role="status"
                >
                  <CheckCircle2 className="size-6 shrink-0" />
                  <p className="text-sm font-semibold">
                    You're in. A new colony of stories is on its way to{" "}
                    <span className="text-sap">{email}</span>.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  noValidate
                  className="mx-auto mt-9 max-w-md"
                >
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="flex-1 text-left">
                      <label htmlFor="nl-email" className="sr-only">
                        Email address
                      </label>
                      <Input
                        id="nl-email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (error) setError("")
                        }}
                        aria-invalid={!!error}
                        aria-describedby={error ? "nl-error" : undefined}
                      />
                    </div>
                    <Button type="submit" size="lg" className="sm:shrink-0">
                      Subscribe
                    </Button>
                  </div>
                  {error && (
                    <p
                      id="nl-error"
                      className="mt-3 text-left text-sm font-medium text-petal"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}

              <p className="mt-5 text-xs text-lichen">
                Join 12,400 photographers · unsubscribe anytime
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
