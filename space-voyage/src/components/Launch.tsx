import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Check, Sprout, Loader2 } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { WORLDS } from "@/data"

type Errors = { name?: string; email?: string }

export function Launch() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [world, setWorld] = useState(WORLDS[0].name)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = "A real email so we can reach you."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setStatus("sending")
    window.setTimeout(() => setStatus("done"), 1100)
  }

  return (
    <section id="launch" className="relative scroll-mt-24 px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-lift lg:grid-cols-2">
            {/* Left — warm editorial panel */}
            <div className="relative flex flex-col justify-between gap-8 bg-bark p-8 text-cream sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  background:
                    "radial-gradient(120% 80% at 0% 0%, rgba(198,123,92,0.55), transparent 60%)",
                }}
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-cream/90">
                  <Sprout className="size-3.5" /> Plan launch
                </span>
                <h2 className="mt-5 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
                  Hold a seat on the maiden voyage
                </h2>
                <p className="mt-4 max-w-sm leading-relaxed text-cream/80">
                  Leave your details and a named navigator will write back within
                  two days to walk you through the slow road out.
                </p>
              </div>
              <ul className="relative space-y-3 text-sm text-cream/85">
                {["No deposit to enquire", "Fully transferable fares", "Three-week desert residency included"].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-2.5">
                      <span className="grid size-5 place-items-center rounded-full bg-terracotta/40">
                        <Check className="size-3" />
                      </span>
                      {t}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Right — form / success */}
            <div className="p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {status === "done" ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex h-full flex-col items-center justify-center text-center"
                  >
                    <div className="grid size-16 place-items-center rounded-organic bg-olive text-cream shadow-soft">
                      <Check className="size-8" />
                    </div>
                    <h3 className="mt-6 font-serif text-2xl text-bark">
                      Your seat is held
                    </h3>
                    <p className="mt-3 max-w-xs text-bark-soft">
                      Thank you, {name.split(" ")[0] || "traveller"}. A navigator
                      will reach out about your passage to{" "}
                      <span className="font-medium text-terracotta-deep">{world}</span>.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-7"
                      onClick={() => {
                        setStatus("idle")
                        setName("")
                        setEmail("")
                        setErrors({})
                      }}
                    >
                      Send another
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={onSubmit}
                    noValidate
                    className="flex flex-col gap-5"
                  >
                    <div className="grid gap-2">
                      <Label htmlFor="name" className="text-bark">
                        Your name
                      </Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ada Lovelace"
                        aria-invalid={!!errors.name}
                        autoComplete="name"
                      />
                      {errors.name && (
                        <p className="text-sm text-destructive">{errors.name}</p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="email" className="text-bark">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@earth.co"
                        aria-invalid={!!errors.email}
                        autoComplete="email"
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email}</p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="world" className="text-bark">
                        Where to?
                      </Label>
                      <select
                        id="world"
                        value={world}
                        onChange={(e) => setWorld(e.target.value)}
                        className="h-12 w-full cursor-pointer rounded-2xl border-2 border-input bg-card/70 px-4 text-base text-bark outline-none transition-colors focus-visible:border-terracotta focus-visible:ring-[3px] focus-visible:ring-ring/30 md:text-sm"
                      >
                        {WORLDS.map((w) => (
                          <option key={w.name} value={w.name}>
                            {w.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === "sending"}
                      className="mt-1 w-full"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="size-5 animate-spin" />
                          Reserving…
                        </>
                      ) : (
                        "Hold my seat"
                      )}
                    </Button>
                    <p className="text-center text-xs text-bark-soft">
                      No deposit. We will only ever email you about your voyage.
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
