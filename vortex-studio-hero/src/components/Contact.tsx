import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowUpRight, CheckCircle2 } from "lucide-react"
import { Reveal } from "./Reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string; brief?: string }

const inputClass =
  "h-12 rounded-xl border-silver/20 bg-navy/50 px-4 text-silver-bright placeholder:text-fog/60 focus-visible:ring-gold/50 focus-visible:border-gold/40 shadow-[0_-1px_0_rgba(0,0,0,0.4)_inset,0_1px_0_rgba(255,255,255,0.05)_inset]"

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const brief = String(data.get("brief") || "").trim()

    const next: Errors = {}
    if (name.length < 2) next.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "A valid email, please."
    if (brief.length < 10) next.brief = "A sentence or two about the project."
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      e.currentTarget.reset()
    }
  }

  return (
    <section id="contact" className="relative px-4 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="panel-glass grain relative overflow-hidden rounded-[1.8rem] p-8 md:p-12">
            {/* glowing core behind the panel for depth */}
            <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-gold/15 blur-3xl" aria-hidden />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">Start a chat</p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-silver-bright sm:text-4xl">
                Let's build something with depth.
              </h2>
              <p className="mt-3 max-w-md text-fog">
                Tell us what you're shaping. Viktor reads every brief and replies within two business days.
              </p>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16, rotateX: 10 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="surface-extruded mt-8 flex items-center gap-4 rounded-2xl p-6"
                  >
                    <CheckCircle2 className="size-9 shrink-0 text-gold" />
                    <div>
                      <p className="font-display text-lg text-silver-bright">Brief received.</p>
                      <p className="text-sm text-fog">We'll be in your inbox within two business days. Welcome to the studio.</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-8 grid gap-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="grid gap-2">
                        <Label htmlFor="name" className="text-fog">Name</Label>
                        <Input id="name" name="name" placeholder="Ada Lovelace" className={inputClass} aria-invalid={!!errors.name} />
                        {errors.name && <span className="text-xs text-burgundy" style={{ color: "#ff6b88" }}>{errors.name}</span>}
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email" className="text-fog">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="ada@studio.com" className={inputClass} aria-invalid={!!errors.email} />
                        {errors.email && <span className="text-xs" style={{ color: "#ff6b88" }}>{errors.email}</span>}
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="brief" className="text-fog">Project brief</Label>
                      <textarea
                        id="brief"
                        name="brief"
                        rows={4}
                        placeholder="We're building an immersive product and need a hyperreal hero..."
                        className={`${inputClass} h-auto resize-none py-3`}
                        aria-invalid={!!errors.brief}
                      />
                      {errors.brief && <span className="text-xs" style={{ color: "#ff6b88" }}>{errors.brief}</span>}
                    </div>
                    <button
                      type="submit"
                      className="shadow-gold group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-gold via-gold to-gold-deep px-7 py-3.5 text-sm font-semibold text-[#1a1300] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                      Send the brief
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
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
