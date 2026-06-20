import { useState } from "react"
import { Label } from "./ui/label"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { PixelSprite } from "./PixelSprite"

type Errors = { name?: string; email?: string; project?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", project: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(v: typeof values): Errors {
    const e: Errors = {}
    if (!v.name.trim()) e.name = "Enter your player name"
    if (!v.email.trim()) e.email = "Enter your email"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
      e.email = "That email looks glitched"
    if (!v.project.trim()) e.project = "Tell us about the quest"
    return e
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      setSent(true)
    }
  }

  function update(key: keyof typeof values, val: string) {
    setValues((s) => ({ ...s, [key]: val }))
    if (errors[key]) setErrors((s) => ({ ...s, [key]: undefined }))
  }

  return (
    <section id="contact" className="border-b-4 border-ink bg-night py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <span className="font-pixel text-[10px] uppercase text-lime">
            ▣ New game
          </span>
          <h2 className="mt-5 font-pixel text-2xl leading-relaxed text-paper pix-text-shadow sm:text-3xl">
            START YOUR <span className="text-magenta">QUEST</span>
          </h2>
          <p className="mt-6 font-terminal text-2xl leading-snug text-[#c9bdf0]">
            Drop a coin and tell us about your world. We reply within one
            business day with a battle plan and a quote.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <span className="animate-[bob_0.9s_steps(4,end)_infinite]">
              <PixelSprite name="hero" size={5} title="Shamoni hero" />
            </span>
            <p className="font-pixel text-[9px] uppercase leading-relaxed text-gold">
              hello@shamoni.gg<br />
              <span className="text-[#9a8fc0]">Mon–Fri · 9:00–18:00</span>
            </p>
          </div>
        </div>

        <div className="border-[6px] border-ink bg-void p-7 pix-shadow-lg">
          {sent ? (
            <div
              role="status"
              className="flex flex-col items-center py-8 text-center"
            >
              <span className="animate-[coin_0.6s_steps(8,end)_infinite]">
                <PixelSprite name="coin" size={6} title="coin" />
              </span>
              <h3 className="mt-6 font-pixel text-base text-lime">
                NEW HIGH SCORE!
              </h3>
              <p className="mt-4 font-terminal text-xl text-[#d9cffa]">
                Quest received, {values.name || "player"}. Check your inbox —
                we are loading your battle plan.
              </p>
              <Button
                variant="cyan"
                className="mt-8"
                onClick={() => {
                  setSent(false)
                  setValues({ name: "", email: "", project: "" })
                }}
              >
                Play again
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Player name</Label>
                <Input
                  id="name"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  placeholder="ARCADE_HERO"
                />
                {errors.name && (
                  <p className="font-pixel text-[8px] uppercase text-blood">
                    ✕ {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  placeholder="player@arcade.gg"
                />
                {errors.email && (
                  <p className="font-pixel text-[8px] uppercase text-blood">
                    ✕ {errors.email}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="project">The quest</Label>
                <textarea
                  id="project"
                  rows={4}
                  value={values.project}
                  onChange={(e) => update("project", e.target.value)}
                  aria-invalid={!!errors.project}
                  placeholder="A 16-bit platformer mascot + tileset..."
                  className="w-full border-4 border-ink bg-void px-3 py-2 font-terminal text-xl text-paper outline-none placeholder:text-[#7a6f95] focus-visible:bg-night aria-invalid:border-blood aria-invalid:bg-[#2a0d12]"
                />
                {errors.project && (
                  <p className="font-pixel text-[8px] uppercase text-blood">
                    ✕ {errors.project}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="w-full">
                Press start ▶
              </Button>
              <p className="text-center font-pixel text-[8px] uppercase text-[#9a8fc0]">
                Free first draft · no spam ever
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
