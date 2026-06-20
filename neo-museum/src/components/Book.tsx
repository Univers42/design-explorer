import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckCircle2, Send, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Reveal } from "@/components/Reveal"
import { chapters } from "@/data"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; date?: string }

export function Book() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    chapter: chapters[0].id,
  })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const validate = () => {
    const e: Errors = {}
    if (form.name.trim().length < 2) e.name = "Enter your visitor name"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email frequency"
    if (!form.date) e.date = "Pick a transmission date"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true)
  }

  return (
    <section
      id="book"
      className="relative border-t border-[rgba(138,77,255,0.25)] py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_120%,rgba(255,46,151,0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        <div className="panel grid overflow-hidden md:grid-cols-[1fr_1.1fr]">
          {/* left blurb */}
          <div className="relative hidden flex-col justify-between border-r border-[rgba(138,77,255,0.3)] bg-[rgba(12,7,38,0.6)] p-8 md:flex">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(25,227,255,0.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,46,151,0.12) 1px,transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            <div className="relative">
              <p className="font-hud text-xs uppercase tracking-[0.35em] text-[#19e3ff]">
                ▚ BOOK YOUR UPLINK
              </p>
              <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight">
                Step into <span className="neon-pink">deep time</span>
              </h2>
              <p className="mt-4 font-body text-sm leading-relaxed text-[#9b93cf]">
                Reserve a slot and we'll beam your visitor card to your inbox.
                Slots run every 20 minutes; After-Dark sessions are weekends only.
              </p>
            </div>
            <ul className="relative mt-8 flex flex-col gap-2 font-hud text-[11px] uppercase tracking-[0.18em] text-[#7d76b3]">
              <li className="flex items-center gap-2">
                <span className="size-1.5 bg-[#19e3ff]" /> 5 holo-chapters open daily
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 bg-[#ff2e97]" /> Free cancellation up to 24h
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 bg-[#8a4dff]" /> Step-free, low-stimulus AM mode
              </li>
            </ul>
          </div>

          {/* right form */}
          <div className="relative p-7 md:p-9">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[360px] flex-col items-center justify-center text-center"
                >
                  <span className="grid size-16 place-items-center border border-[#9dff5b] bg-[rgba(157,255,91,0.1)] text-[#9dff5b] shadow-[0_0_30px_rgba(157,255,91,0.5)]">
                    <CheckCircle2 className="size-8" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold uppercase text-[#eae6ff]">
                    Uplink confirmed
                  </h3>
                  <p className="mt-2 max-w-xs font-body text-sm text-[#9b93cf]">
                    Transmission booked for{" "}
                    <span className="neon-cyan">{form.name}</span>. Your visitor
                    card is en route to{" "}
                    <span className="text-[#cfc8ff]">{form.email}</span>.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-7"
                    onClick={() => {
                      setSent(false)
                      setForm({ name: "", email: "", date: "", chapter: chapters[0].id })
                    }}
                  >
                    Book another slot
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={submit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  <p className="font-hud text-xs uppercase tracking-[0.3em] text-[#ff2e97] md:hidden">
                    ▚ BOOK YOUR UPLINK
                  </p>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name" className="font-hud text-[11px] uppercase tracking-[0.2em] text-[#9b93cf]">
                      Visitor name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Ada Lovelace"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <span className="font-hud text-[11px] uppercase tracking-wide text-[#ff2e97]">
                        ⚠ {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email" className="font-hud text-[11px] uppercase tracking-[0.2em] text-[#9b93cf]">
                      Email frequency
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@signal.net"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <span className="font-hud text-[11px] uppercase tracking-wide text-[#ff2e97]">
                        ⚠ {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="date" className="font-hud text-[11px] uppercase tracking-[0.2em] text-[#9b93cf]">
                      Transmission date
                    </Label>
                    <div className="relative">
                      <Input
                        id="date"
                        type="date"
                        value={form.date}
                        onChange={(e) => set("date", e.target.value)}
                        aria-invalid={!!errors.date}
                        className="[color-scheme:dark]"
                      />
                      <Calendar className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#8a4dff]" />
                    </div>
                    {errors.date && (
                      <span className="font-hud text-[11px] uppercase tracking-wide text-[#ff2e97]">
                        ⚠ {errors.date}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label className="font-hud text-[11px] uppercase tracking-[0.2em] text-[#9b93cf]">
                      Lead chapter
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {chapters.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => set("chapter", c.id)}
                          className={cn(
                            "cursor-pointer border px-3 py-2 font-hud text-[10px] uppercase tracking-[0.15em] transition-all",
                            form.chapter === c.id
                              ? "border-[#19e3ff] bg-[rgba(25,227,255,0.12)] text-[#d7fbff] shadow-[0_0_14px_rgba(25,227,255,0.3)]"
                              : "border-[rgba(138,77,255,0.3)] text-[#9b93cf] hover:border-[rgba(138,77,255,0.6)]"
                          )}
                        >
                          {c.index} {c.name.split(" ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="mt-2 w-full">
                    Confirm uplink <Send className="size-4" />
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
