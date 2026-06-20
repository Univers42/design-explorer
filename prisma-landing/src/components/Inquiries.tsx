import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Reveal } from "./Reveal"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Send, PartyPopper, AlertTriangle } from "lucide-react"

type Errors = { name?: string; email?: string; pitch?: string }

const DISCIPLINES = ["PHOTO", "FILM", "WRITING", "MUSIC", "DESIGN", "CHAOS"]

export function Inquiries() {
  const [values, setValues] = useState({ name: "", email: "", pitch: "" })
  const [discipline, setDiscipline] = useState("CHAOS")
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "We need something to call you."
    if (!values.email.trim()) e.email = "Where do we send the invite?"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks broken (and not in a cool way)."
    if (!values.pitch.trim()) e.pitch = "Tell us literally anything."
    else if (values.pitch.trim().length < 8) e.pitch = "Give us a bit more than that."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setDone(true)
  }

  const field = (key: keyof typeof values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: ev.target.value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  return (
    <section id="inquiries" className="relative overflow-hidden bg-chaos-purple py-20">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-25" />
      <div className="pointer-events-none absolute -right-16 top-10 h-56 w-56 animate-spin-slow rounded-full bg-chaos-pink/40 blur-2xl" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal rotate={-1}>
          <span className="inline-block rotate-[-2deg] border-[3px] border-ink bg-chaos-lime px-3 py-1 font-mono text-xs font-bold uppercase shadow-[4px_4px_0_0_#0a0a0a]">
            * INQUIRIES / JOIN THE LAB
          </span>
        </Reveal>
        <Reveal delay={0.05} className="mt-5">
          <h2 className="font-anton text-5xl uppercase leading-[0.88] tracking-tight text-chaos-cream sm:text-7xl">
            SLIDE INTO{" "}
            <span className="bg-chaos-yellow px-2 text-ink">OUR INBOX.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12} className="mt-8">
          <div className="rotate-[0.5deg] border-4 border-ink bg-chaos-cream p-6 shadow-brut-lg sm:p-8">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto grid h-16 w-16 animate-wobble place-items-center border-4 border-ink bg-chaos-green shadow-brut">
                    <PartyPopper className="h-8 w-8 text-ink" strokeWidth={2.5} />
                  </div>
                  <h3 className="mt-5 font-anton text-3xl uppercase text-ink sm:text-4xl">
                    YOU'RE IN, {values.name.split(" ")[0].toUpperCase() || "WEIRDO"}!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md font-grotesk font-medium text-ink">
                    The group chat link is flying to{" "}
                    <span className="bg-chaos-pink px-1 text-chaos-cream">{values.email}</span>{" "}
                    right now. Filed under {discipline}. Go make a mess.
                  </p>
                  <button
                    onClick={() => {
                      setDone(false)
                      setValues({ name: "", email: "", pitch: "" })
                    }}
                    className="mt-6 inline-flex cursor-pointer items-center border-[3px] border-ink bg-chaos-blue px-5 py-2.5 font-archivo text-xs uppercase tracking-wide text-chaos-cream shadow-brut transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid gap-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name" className="font-archivo text-xs uppercase tracking-wide text-ink">
                        Name / alias
                      </Label>
                      <Input
                        id="name"
                        value={values.name}
                        onChange={field("name")}
                        placeholder="dj internet"
                        className="mt-2 h-12 rounded-none border-[3px] border-ink bg-chaos-cream text-base font-medium shadow-[3px_3px_0_0_#0a0a0a] focus-visible:ring-0"
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <ErrLine msg={errors.name} />}
                    </div>
                    <div>
                      <Label htmlFor="email" className="font-archivo text-xs uppercase tracking-wide text-ink">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={field("email")}
                        placeholder="you@chaos.lol"
                        className="mt-2 h-12 rounded-none border-[3px] border-ink bg-chaos-cream text-base font-medium shadow-[3px_3px_0_0_#0a0a0a] focus-visible:ring-0"
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <ErrLine msg={errors.email} />}
                    </div>
                  </div>

                  <div>
                    <Label className="font-archivo text-xs uppercase tracking-wide text-ink">
                      Your weapon of choice
                    </Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {DISCIPLINES.map((d, i) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDiscipline(d)}
                          className={`cursor-pointer border-[3px] border-ink px-3 py-1.5 font-archivo text-xs uppercase tracking-wide shadow-[3px_3px_0_0_#0a0a0a] transition-transform hover:-translate-y-0.5 ${
                            discipline === d
                              ? "bg-chaos-pink text-chaos-cream"
                              : ["bg-chaos-yellow", "bg-chaos-lime", "bg-chaos-cyan", "bg-chaos-orange", "bg-chaos-green", "bg-chaos-cream"][i % 6] + " text-ink"
                          }`}
                          aria-pressed={discipline === d}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="pitch" className="font-archivo text-xs uppercase tracking-wide text-ink">
                      Pitch us your worst idea
                    </Label>
                    <textarea
                      id="pitch"
                      value={values.pitch}
                      onChange={field("pitch")}
                      rows={4}
                      placeholder="a zine printed entirely on receipts. go."
                      className="mt-2 w-full resize-none rounded-none border-[3px] border-ink bg-chaos-cream p-3 font-grotesk text-base font-medium text-ink shadow-[3px_3px_0_0_#0a0a0a] outline-none placeholder:text-ink/40"
                      aria-invalid={!!errors.pitch}
                    />
                    {errors.pitch && <ErrLine msg={errors.pitch} />}
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex cursor-pointer items-center justify-center gap-3 border-4 border-ink bg-chaos-blue px-6 py-4 font-anton text-xl uppercase tracking-wide text-chaos-cream shadow-brut transition-transform hover:-translate-y-1 active:translate-x-1.5 active:translate-y-1.5 active:shadow-none"
                  >
                    SEND IT
                    <Send className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={2.5} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ErrLine({ msg }: { msg: string }) {
  return (
    <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-chaos-magenta">
      <AlertTriangle className="h-3.5 w-3.5" strokeWidth={3} /> {msg}
    </p>
  )
}
