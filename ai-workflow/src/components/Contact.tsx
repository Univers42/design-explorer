import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Magnetic } from "@/components/motion"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; company?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", company: "", use: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name"
    if (!values.email.trim()) e.email = "We need an email to reach you"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email doesn't look right"
    if (!values.company.trim()) e.company = "What's your company?"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const set = (k: keyof typeof values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k as keyof Errors]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const fieldClass = (k: keyof Errors) =>
    cn(
      "w-full rounded-2xl border bg-white/[0.03] px-4 py-3 text-sm outline-none transition-all duration-300 placeholder:text-muted-foreground/60",
      "focus:border-cyan/60 focus:ring-2 focus:ring-cyan/30",
      errors[k] ? "border-destructive/70" : "border-white/10"
    )

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div className="blob blob-violet drift-a left-[-8%] bottom-[-10%] h-[36vw] w-[36vw] opacity-50" aria-hidden />
      <div className="blob blob-magenta drift-b right-[-8%] top-[-10%] h-[32vw] w-[32vw] opacity-40" aria-hidden />

      <div className="relative mx-auto max-w-3xl px-4">
        <Reveal>
          <div className="grad-border overflow-hidden rounded-[2rem] bg-card/70 p-8 shadow-[0_40px_120px_-40px_rgba(45,226,255,0.4)] sm:p-12">
            {!sent ? (
              <>
                <div className="text-center">
                  <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs">
                    <Sparkles className="size-3.5 text-cyan" />
                    Get started in minutes
                  </span>
                  <h2 className="font-display mt-5 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                    Put your first workflow{" "}
                    <span className="text-gradient-static">in motion</span>
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                    Tell us a bit about you and we'll spin up a tailored
                    workspace — free, no card required.
                  </p>
                </div>

                <form onSubmit={onSubmit} noValidate className="mt-8 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                        Name
                      </label>
                      <input
                        id="name"
                        value={values.name}
                        onChange={set("name")}
                        placeholder="Ada Lovelace"
                        className={fieldClass("name")}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-destructive">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                        Work email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={set("email")}
                        placeholder="ada@company.com"
                        className={fieldClass("email")}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-destructive">{errors.email}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Company
                    </label>
                    <input
                      id="company"
                      value={values.company}
                      onChange={set("company")}
                      placeholder="Analytical Engines Inc."
                      className={fieldClass("company")}
                      aria-invalid={!!errors.company}
                    />
                    {errors.company && (
                      <p className="mt-1 text-xs text-destructive">{errors.company}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="use" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      What would you automate first?{" "}
                      <span className="text-muted-foreground/50">(optional)</span>
                    </label>
                    <textarea
                      id="use"
                      value={values.use}
                      onChange={set("use")}
                      rows={3}
                      placeholder="e.g. route inbound leads to the right rep and log them in our CRM"
                      className={cn(fieldClass("name"), "resize-none")}
                    />
                  </div>

                  <Magnetic strength={0.2} className="w-full">
                    <Button type="submit" size="lg" className="w-full">
                      Create my free workspace
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Magnetic>
                  <p className="text-center text-xs text-muted-foreground/70">
                    By continuing you agree to our terms. Cancel anytime.
                  </p>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="grid size-16 place-items-center rounded-full grad-fill text-[#07060d]">
                  <CheckCircle2 className="size-8" />
                </span>
                <h2 className="font-display mt-6 text-3xl font-bold">
                  You're in motion, {values.name.split(" ")[0] || "friend"}!
                </h2>
                <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                  We've sent setup instructions to{" "}
                  <span className="text-foreground">{values.email}</span>. Your
                  free workspace will be ready before you finish reading this.
                </p>
                <Button
                  variant="outline"
                  className="mt-7"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", company: "", use: "" })
                  }}
                >
                  <span>Send another</span>
                </Button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
