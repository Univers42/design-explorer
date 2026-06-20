import { useState, type FormEvent } from "react"
import { Check, Send } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; amount?: string }

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [amount, setAmount] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!name.trim()) e.name = "We need a name to write on the account."
    if (!email.trim()) e.email = "An email, please."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That email looks a bit smudged."
    if (!amount.trim()) e.amount = "How much are we starting with?"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const fieldClass = (bad?: string) =>
    cn(
      "w-full border-[2.5px] bg-paper px-4 py-3 font-mono-raw text-sm text-marker placeholder:text-pencil/50 outline-none",
      bad ? "border-clay" : "border-marker"
    )

  return (
    <section id="reach" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <div className="sketch-box-2 shadow-stamp-ink relative bg-ink p-8 sm:p-12">
        <span className="tape absolute left-1/2 top-0" />
        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr]">
          {/* copy */}
          <div>
            <p className="mb-3 inline-block -rotate-1 border-[2.5px] border-paper bg-highlight px-3 py-1 font-mono-raw text-xs font-bold uppercase tracking-wider text-marker">
              Open an account
            </p>
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-paper sm:text-4xl">
              Two minutes.
              <br />
              <span className="font-hand text-highlight">zero paperwork.</span>
            </h2>
            <p className="mt-4 max-w-sm font-mono-raw text-sm leading-relaxed text-paper/75">
              Drop your details and we'll sketch out an account tailored to you.
              No credit pull, no commitment, no fine print.
            </p>
          </div>

          {/* form / success */}
          <div className="sketch-box bg-paper p-6 shadow-stamp">
            {sent ? (
              <div
                role="status"
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <span className="mb-4 grid size-16 place-items-center rounded-full border-[2.5px] border-marker bg-moss text-paper rot-2">
                  <Check className="size-8" strokeWidth={3} />
                </span>
                <h3 className="font-display text-2xl font-extrabold text-marker">
                  You're in, {name.split(" ")[0]}!
                </h3>
                <p className="mt-2 font-mono-raw text-sm text-pencil">
                  We've scribbled down your spot. Check{" "}
                  <span className="marker">{email}</span> for next steps.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setName("")
                    setEmail("")
                    setAmount("")
                  }}
                  className="press raw-btn mt-6 border-[2.5px] border-marker bg-highlight px-5 py-2.5 font-mono-raw text-sm font-bold text-marker shadow-stamp"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                <div>
                  <label className="mb-1.5 block font-mono-raw text-xs font-bold uppercase tracking-wide text-marker">
                    Your name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Pencil"
                    className={fieldClass(errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1 font-hand text-base text-clay">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block font-mono-raw text-xs font-bold uppercase tracking-wide text-marker">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@inbox.com"
                    className={fieldClass(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1 font-hand text-base text-clay">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block font-mono-raw text-xs font-bold uppercase tracking-wide text-marker">
                    Starting deposit
                  </label>
                  <input
                    inputMode="numeric"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="$50 is plenty"
                    className={fieldClass(errors.amount)}
                  />
                  {errors.amount && (
                    <p className="mt-1 font-hand text-base text-clay">
                      {errors.amount}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="press raw-btn group flex w-full items-center justify-center gap-2 border-[2.5px] border-marker bg-ink px-5 py-3.5 font-mono-raw text-sm font-bold text-paper shadow-stamp-clay"
                >
                  Open my account
                  <Send className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
