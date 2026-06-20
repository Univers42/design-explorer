import { useState, type FormEvent } from "react"
import { Check, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string }

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [shaking, setShaking] = useState(false)
  const [state, setState] = useState<"idle" | "loading" | "done">("idle")

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us your name"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email"
    return e
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    if (state === "loading" || state === "done") return
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      setShaking(true)
      setTimeout(() => setShaking(false), 450)
      return
    }
    setState("loading")
    setTimeout(() => setState("done"), 1200)
  }

  return (
    <section id="contact" className="px-6 py-24">
      <Reveal className="mx-auto max-w-xl">
        <div className="overflow-hidden rounded-3xl border border-border bg-white p-8 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.5)] md:p-10">
          <div className="text-center">
            <span className="font-mono-label text-[11px] text-ai">
              Get started
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Begin your free trial
            </h2>
            <p className="mt-3 text-zinc-600">
              14 days free. No card needed. Cancel anytime.
            </p>
          </div>

          {state === "done" ? (
            <div className="mt-8 flex flex-col items-center py-6 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-success/15">
                <span className="grid size-11 place-items-center rounded-full bg-success text-white">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none">
                    <path
                      d="M5 12l4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="check-draw"
                    />
                  </svg>
                </span>
              </span>
              <h3 className="mt-5 text-xl font-semibold">You're in, {name.split(" ")[0]}!</h3>
              <p className="mt-2 text-zinc-600">
                Check <span className="font-medium text-foreground">{email}</span> for your
                workspace link.
              </p>
              <button
                onClick={() => {
                  setState("idle")
                  setName("")
                  setEmail("")
                }}
                className="press ul-grow mt-5 cursor-pointer text-sm font-medium text-ai"
              >
                Send another
              </button>
            </div>
          ) : (
            <form
              onSubmit={submit}
              noValidate
              className={cn("mt-8 space-y-4", shaking && "shake")}
            >
              <div>
                <Input
                  placeholder="Your name"
                  value={name}
                  aria-invalid={!!errors.name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }))
                  }}
                />
                {errors.name && (
                  <p className="mt-1.5 pl-1 text-xs font-medium text-error">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  aria-invalid={!!errors.email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
                  }}
                />
                {errors.email && (
                  <p className="mt-1.5 pl-1 text-xs font-medium text-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={state === "loading"}
                className="press sheen flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-base font-medium text-white hover:bg-zinc-800 disabled:cursor-wait disabled:opacity-80"
              >
                {state === "loading" ? (
                  <>
                    <span className="spin size-4 rounded-full border-2 border-white/40 border-t-white" />
                    Setting up
                  </>
                ) : (
                  <>
                    Create my workspace
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>
              <p className="flex items-center justify-center gap-1.5 text-center text-xs text-zinc-400">
                <Check className="size-3 text-success" />
                Join 18,300+ teams already moving faster
              </p>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  )
}
