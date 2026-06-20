import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Send, CheckCircle2, Loader2 } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; story?: string }

export function Epilogue() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [story, setStory] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle")

  function validate(): Errors {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us who's writing."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "A real email, please."
    if (story.trim().length < 8) e.story = "Give us a sentence or two."
    return e
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setStatus("sending")
    window.setTimeout(() => setStatus("done"), 1100)
  }

  return (
    <section id="epilogue" className="relative scroll-mt-24 px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-5xl items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="font-chapter mb-4 text-[11px] text-primary">
            Epilogue
          </p>
          <h2 className="font-story text-balance text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl">
            Now, tell us <span className="ink-volt italic">your</span> story.
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Every great setup is a story waiting to be lit. Share yours and
            we'll help you find the glow that fits the way you work.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "A reply within one chapter (24 hours).",
              "No noise — just light where you need it.",
              "Built for focus, told in your colour.",
            ].map((line) => (
              <li
                key={line}
                className="flex items-start gap-3 text-sm text-muted-foreground"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                {line}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border border-border bg-card/70 p-7 backdrop-blur md:p-8">
            <div
              className="pointer-events-none absolute -inset-px -z-10 rounded-3xl opacity-30 blur-2xl"
              style={{
                background:
                  "linear-gradient(137deg,#4361EE,#E0AEFF,#F72585)",
              }}
              aria-hidden
            />
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-14 text-center"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <CheckCircle2 size={34} />
                  </div>
                  <h3 className="font-story text-2xl text-foreground">
                    Your story is in the queue.
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Thanks, {name.split(" ")[0] || "friend"}. We'll be in touch
                    before the next chapter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle")
                      setName("")
                      setEmail("")
                      setStory("")
                    }}
                    className="mt-7 cursor-pointer rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Write another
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
                  className="space-y-5"
                >
                  <div className="grid gap-2">
                    <Label htmlFor="name" className="text-foreground">
                      Your name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      aria-invalid={!!errors.name}
                      className="bg-secondary/40"
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="email" className="text-foreground">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ada@studio.dev"
                      aria-invalid={!!errors.email}
                      className="bg-secondary/40"
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive">{errors.email}</p>
                    )}
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="story" className="text-foreground">
                      Your setup, in a sentence
                    </Label>
                    <Textarea
                      id="story"
                      value={story}
                      onChange={(e) => setStory(e.target.value)}
                      placeholder="A quiet corner, two screens, and a lamp that never quits…"
                      rows={4}
                      aria-invalid={!!errors.story}
                      className="bg-secondary/40"
                    />
                    {errors.story && (
                      <p className="text-xs text-destructive">{errors.story}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    )}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send my story
                        <Send
                          size={16}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </>
                    )}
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
