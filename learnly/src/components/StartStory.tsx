import { useState, type FormEvent } from "react"
import { ArrowRight, Feather, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; dream?: string }

const dreams = [
  "Land a tech job",
  "Build my own app",
  "Switch careers",
  "Learn for joy",
]

export function StartStory() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [dream, setDream] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us what to call our protagonist."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "We need a real address to send your first chapter."
    if (!dream) e.dream = "Pick the ending you're writing toward."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  return (
    <section
      id="start"
      className="paper-grain relative overflow-hidden py-24 sm:py-32"
    >
      {/* ambient depth */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(253,177,129,0.35),transparent)]" />
        <Feather className="drift-slower absolute left-[12%] top-[30%] size-12 text-ember-deep/30 -rotate-12" />
        <Sparkles className="drift-slow absolute right-[14%] top-[20%] size-10 text-gold/50" />
      </div>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="chapter-label text-primary">Chapter 01 awaits</p>
          <h2 className="narrative-xl mt-4 text-[clamp(2.2rem,5vw,3.8rem)]">
            Turn the page on{" "}
            <span className="ink-underline italic text-primary">your story.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">
            Tell us where you want the story to go. We&apos;ll send your first
            chapter — free, today.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto mt-12 max-w-xl">
          <div className="ember-glow absolute -inset-6 -z-10 rounded-[3rem]" />
          <div className="relative rounded-[2rem] border border-paper-edge bg-card p-7 shadow-[0_40px_90px_-50px_rgba(42,33,24,0.6)] sm:p-9">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="py-6 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <span className="mx-auto grid size-16 place-items-center rounded-full bg-gradient-to-br from-ember-deep to-gold text-paper shadow-[0_18px_40px_-16px_rgba(240,138,75,0.9)]">
                    <Sparkles className="size-8" />
                  </span>
                  <h3 className="font-display mt-6 text-3xl font-700 text-foreground">
                    And so it begins, {name.split(" ")[0]}.
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-pretty leading-relaxed text-ink-soft">
                    Chapter 01 is on its way to{" "}
                    <span className="font-semibold text-foreground">{email}</span>.
                    Your path toward{" "}
                    <span className="font-semibold text-primary">
                      &ldquo;{dream}&rdquo;
                    </span>{" "}
                    is already being written.
                  </p>
                  <Button
                    onClick={() => {
                      setSent(false)
                      setName("")
                      setEmail("")
                      setDream("")
                      setErrors({})
                    }}
                    variant="outline"
                    className="mt-7 cursor-pointer rounded-full border-paper-edge bg-paper px-6 hover:bg-secondary"
                  >
                    Write another beginning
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
                  className="space-y-5"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">
                      Our protagonist&apos;s name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-err" : undefined}
                      className="h-11 rounded-xl border-input bg-paper text-base"
                    />
                    {errors.name && (
                      <p id="name-err" className="text-sm text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                      Where to send chapter one
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ada@learnly.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-err" : undefined}
                      className="h-11 rounded-xl border-input bg-paper text-base"
                    />
                    {errors.email && (
                      <p id="email-err" className="text-sm text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-foreground">
                      The ending you&apos;re writing toward
                    </Label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {dreams.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => {
                            setDream(d)
                            setErrors((p) => ({ ...p, dream: undefined }))
                          }}
                          className={cn(
                            "cursor-pointer rounded-xl border px-4 py-3 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                            dream === d
                              ? "border-primary bg-primary text-primary-foreground shadow-[0_10px_24px_-14px_rgba(194,85,43,0.9)]"
                              : "border-paper-edge bg-paper text-foreground hover:border-ember-deep/60 hover:bg-secondary"
                          )}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                    {errors.dream && (
                      <p className="text-sm text-destructive">{errors.dream}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="group h-12 w-full cursor-pointer rounded-full bg-primary text-base text-primary-foreground shadow-[0_16px_40px_-16px_rgba(194,85,43,0.95)] hover:bg-ember-deep"
                  >
                    Send me chapter one
                    <ArrowRight className="size-4.5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <p className="text-center text-xs text-ink-soft">
                    Free forever to start. No card. Cancel between chapters.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
