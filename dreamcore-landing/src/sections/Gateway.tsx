import { useState } from "react"
import { motion } from "motion/react"
import { Check, Loader2, Sparkles } from "lucide-react"
import { steps } from "@/data"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const WORLD_BG =
  "https://res.cloudinary.com/dy5er7kv5/image/upload/q_auto/f_auto/v1779706392/image_2_gkcdlx.png"

type Status = "idle" | "loading" | "done"

export default function Gateway() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>("idle")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (status === "loading") return
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!name.trim()) return setError("Whisper us a name to call you by.")
    if (!ok) return setError("That email doesn't look like a real threshold.")
    setError(null)
    setStatus("loading")
    setTimeout(() => setStatus("done"), 1100)
  }

  return (
    <section id="gateway" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* steps */}
        <div>
          <span className="text-xs tracking-[0.25em] text-muted-foreground uppercase">
            How you cross over
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            Three steps to <span className="text-iri">the threshold</span>
          </h2>

          <ol className="mt-10 space-y-4">
            {steps.map((s, i) => (
              <motion.li
                key={s.no}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="iri-edge glass flex items-start gap-4 rounded-3xl p-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 font-serif text-lg text-iri">
                  {s.no}
                </span>
                <div>
                  <h3 className="font-serif text-xl text-foreground">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* portal form on a glass slab over the dream world */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="iri-edge glass-strong glow-soft relative overflow-hidden rounded-[2.2rem] p-1.5"
        >
          {/* world backdrop behind the glass */}
          <img
            src={WORLD_BG}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover opacity-30"
            onError={(e) => {
              ;(e.currentTarget as HTMLImageElement).style.display = "none"
            }}
          />
          <div
            className="anim-morph absolute -left-10 -top-10 h-40 w-40 rounded-full opacity-60 blur-3xl"
            style={{ background: "#dcd2f2" }}
          />

          <div className="relative rounded-[1.9rem] bg-black/25 p-7 backdrop-blur-md sm:p-9">
            {status === "done" ? (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="anim-bob grid h-16 w-16 place-items-center rounded-full glass-strong iri-edge">
                  <Check className="h-7 w-7 text-mint" />
                </span>
                <h3 className="mt-6 font-serif text-3xl text-iri">The portal stirs</h3>
                <p className="mt-3 max-w-xs text-sm text-foreground/80">
                  Welcome, {name.trim()}. A single shimmering link is drifting toward{" "}
                  <span className="text-foreground">{email}</span>. Watch the glass.
                </p>
                <button
                  onClick={() => {
                    setStatus("idle")
                    setName("")
                    setEmail("")
                  }}
                  className="glass glass-sheen mt-7 cursor-pointer rounded-full px-6 py-2.5 text-sm text-foreground transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  Open another portal
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="mb-1 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] tracking-[0.18em] text-foreground/85 uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-lilac" /> Request a key
                </div>
                <h3 className="mt-3 font-serif text-3xl text-foreground">
                  Enter the portal
                </h3>
                <p className="mt-2 text-sm text-foreground/75">
                  Leave a trace and we will send a way in. No clutter — just wonder.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-foreground/85">
                      Your name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="A dreamer's name"
                      className="h-12 rounded-2xl border-white/20 bg-white/10 text-foreground placeholder:text-foreground/40 focus-visible:ring-ring"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-foreground/85">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@dreamscape.io"
                      aria-invalid={!!error}
                      className="h-12 rounded-2xl border-white/20 bg-white/10 text-foreground placeholder:text-foreground/40 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                {error && (
                  <p className="mt-3 text-sm text-destructive">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="glass-strong glass-sheen iri-edge mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-medium text-foreground transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Opening…
                    </>
                  ) : (
                    "Send my shimmering key"
                  )}
                </button>
                <p className="mt-3 text-center text-xs text-foreground/55">
                  No spam ever. One link, one threshold.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
