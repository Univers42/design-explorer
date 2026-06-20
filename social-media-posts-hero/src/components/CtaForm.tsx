import { useState, type FormEvent } from "react"
import { Check, Send, PartyPopper } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tape, Heart, StarDoodle, Sparkle } from "@/components/Doodles"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; idea?: string }

const TONES = ["Playful", "Warm", "Bold", "Minimal"] as const

export function CtaForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [idea, setIdea] = useState("")
  const [tone, setTone] = useState<(typeof TONES)[number]>("Playful")
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!name.trim()) e.name = "We need a name to sign your scribbles."
    if (!email.trim()) e.email = "Pop an email here."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That email looks a little smudged."
    if (!idea.trim()) e.idea = "Give us one rough idea to draw from."
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setDone(true)
    }
  }

  return (
    <section id="start" className="relative px-4 py-20 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-3xl">
        <div className="wobble-3 ink-border-3 ink-shadow-lg relative bg-secondary p-7 sm:p-10 rot-l">
          <Tape className="absolute -left-4 top-6 rot-l2" />
          <Tape className="absolute -right-4 bottom-10 rot-r2" />
          <StarDoodle className="absolute -right-3 -top-3 size-12 text-primary doodle-float" />

          {!done ? (
            <>
              <div className="text-center">
                <p className="font-marker text-2xl text-primary">
                  draw your first post, free
                </p>
                <h2 className="font-hand mt-1 text-4xl font-bold text-ink sm:text-5xl">
                  Toss us one rough idea
                </h2>
                <p className="mx-auto mt-4 max-w-md font-body text-xl text-ink-soft">
                  We'll sketch a whole week of posts from it and email them over.
                  No card, no catch.
                </p>
              </div>

              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block font-hand text-lg font-bold text-ink"
                    >
                      Your name
                    </label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Maple S."
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-err" : undefined}
                    />
                    {errors.name && (
                      <p id="name-err" className="mt-1 font-body text-base text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block font-hand text-lg font-bold text-ink"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="hello@studio.co"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-err" : undefined}
                    />
                    {errors.email && (
                      <p id="email-err" className="mt-1 font-body text-base text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="idea"
                    className="mb-1.5 block font-hand text-lg font-bold text-ink"
                  >
                    Your messy idea
                  </label>
                  <Input
                    id="idea"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="e.g. launching hand-bound notebooks next week"
                    aria-invalid={!!errors.idea}
                    aria-describedby={errors.idea ? "idea-err" : undefined}
                  />
                  {errors.idea && (
                    <p id="idea-err" className="mt-1 font-body text-base text-destructive">
                      {errors.idea}
                    </p>
                  )}
                </div>

                <div>
                  <span className="mb-2 block font-hand text-lg font-bold text-ink">
                    Pick a vibe
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {TONES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTone(t)}
                        className={cn(
                          "press wobble-pill ink-border cursor-pointer px-4 py-1.5 font-hand text-lg font-bold transition-colors",
                          tone === t
                            ? "bg-primary text-primary-foreground ink-shadow-sm"
                            : "bg-card text-ink hover:bg-paper-2"
                        )}
                        aria-pressed={tone === t}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <Send className="size-5" /> Sketch my week
                </Button>
                <p className="text-center font-body text-base text-ink-soft">
                  <Heart className="mr-1 inline size-4 text-primary" />
                  Loved by 12,000+ makers. Unsubscribe with one pencil stroke.
                </p>
              </form>
            </>
          ) : (
            <div className="py-8 text-center">
              <span className="wobble-3 ink-border-3 ink-shadow mx-auto grid size-20 place-items-center bg-mint">
                <PartyPopper className="size-10 text-ink" strokeWidth={2.2} />
              </span>
              <h2 className="font-hand mt-6 text-4xl font-bold text-ink">
                You're on the board, {name.split(" ")[0]}! 🎉
              </h2>
              <p className="mx-auto mt-3 max-w-md font-body text-xl text-ink-soft">
                We're sketching a <span className="marker-hl">{tone.toLowerCase()}</span>{" "}
                week of posts from "{idea}". Check{" "}
                <span className="font-bold text-ink">{email}</span> in a few
                minutes.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 font-body text-lg text-ink-soft">
                {["Captions drafted", "Doodles drawn", "Schedule pinned"].map(
                  (s) => (
                    <span
                      key={s}
                      className="wobble-pill ink-border inline-flex items-center gap-1.5 bg-card px-3 py-1"
                    >
                      <Check className="size-4 text-primary" strokeWidth={3} /> {s}
                    </span>
                  )
                )}
              </div>
              <Button
                type="button"
                variant="outline"
                className="mt-7"
                onClick={() => {
                  setDone(false)
                  setName("")
                  setEmail("")
                  setIdea("")
                  setErrors({})
                }}
              >
                Sketch another idea
              </Button>
              <Sparkle className="absolute bottom-6 left-8 size-7 text-primary/60" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
