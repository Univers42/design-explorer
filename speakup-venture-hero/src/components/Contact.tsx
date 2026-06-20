import { useState } from "react"
import { Trophy } from "lucide-react"
import { PixelButton } from "./PixelButton"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Enter your player name"
    if (!values.email.trim()) e.email = "We need a comms channel"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks glitched"
    if (!values.message.trim()) e.message = "Tell us your quest"
    return e
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  function set<K extends keyof typeof values>(key: K, v: string) {
    setValues((s) => ({ ...s, [key]: v }))
    if (errors[key]) setErrors((s) => ({ ...s, [key]: undefined }))
  }

  const fieldBase =
    "w-full border-4 border-ink bg-void px-4 py-3 font-terminal text-xl text-paper outline-none placeholder:text-mist/60 focus:border-coin"

  return (
    <section id="contact" className="relative bg-void py-20 tilegrid md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-10">
        <div className="border-4 border-ink bg-night pixel-shadow-lg">
          <div className="border-b-4 border-ink bg-arcade-red px-6 py-4 text-center">
            <span className="font-pixel text-[11px] text-paper">SAY HELLO! · NEW GAME</span>
          </div>

          <div className="p-6 md:p-10">
            {sent ? (
              <div className="flex flex-col items-center py-8 text-center">
                <span className="anim-bob grid size-20 place-items-center border-4 border-ink bg-coin text-ink pixel-shadow">
                  <Trophy className="size-10" />
                </span>
                <h3 className="mt-7 font-pixel text-base uppercase text-slime">
                  Quest accepted!
                </h3>
                <p className="mt-4 max-w-sm font-terminal text-xl text-mist">
                  Message received, {values.name.split(" ")[0] || "player"}. Our team is
                  loading your venture — expect a reply within one business day.
                </p>
                <PixelButton
                  tone="ghost"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", message: "" })
                  }}
                  className="mt-8"
                >
                  ↺ New message
                </PixelButton>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
                <p className="font-terminal text-xl text-mist">
                  Got a bold vision? Insert it below and we&rsquo;ll get back fast.
                </p>

                <div>
                  <label htmlFor="name" className="mb-2 block font-pixel text-[9px] uppercase text-paper">
                    Player name
                  </label>
                  <input
                    id="name"
                    value={values.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Ada Lovelace"
                    aria-invalid={!!errors.name}
                    className={cn(fieldBase, errors.name && "border-arcade-red")}
                  />
                  {errors.name && (
                    <p className="mt-2 font-terminal text-lg text-arcade-red">✖ {errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block font-pixel text-[9px] uppercase text-paper">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="ada@venture.gg"
                    aria-invalid={!!errors.email}
                    className={cn(fieldBase, errors.email && "border-arcade-red")}
                  />
                  {errors.email && (
                    <p className="mt-2 font-terminal text-lg text-arcade-red">✖ {errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block font-pixel text-[9px] uppercase text-paper">
                    Your quest
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => set("message", e.target.value)}
                    placeholder="We want to build the improbable…"
                    aria-invalid={!!errors.message}
                    className={cn(fieldBase, "resize-none", errors.message && "border-arcade-red")}
                  />
                  {errors.message && (
                    <p className="mt-2 font-terminal text-lg text-arcade-red">✖ {errors.message}</p>
                  )}
                </div>

                <PixelButton type="submit" tone="coin" className="w-full py-4">
                  Begin a venture ▶
                </PixelButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
