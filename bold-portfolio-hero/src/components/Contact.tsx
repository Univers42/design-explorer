import { useState, type FormEvent } from "react"
import { ArrowUpRight, Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string; brief?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", brief: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell me your name"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Enter a valid email"
    if (values.brief.trim().length < 10)
      e.brief = "A few more words about the project, please"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
    }
  }

  const set = (k: keyof typeof values) => (ev: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="glass-strong iridescent-rim overflow-hidden rounded-[2.5rem] p-8 sm:p-12">
          <FadeUp>
            <p className="text-xs font-medium uppercase tracking-[0.4em] text-white/80">
              // Let's talk
            </p>
            <h2 className="mt-3 font-display text-5xl uppercase leading-[0.9] text-white sm:text-6xl">
              Start a project
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85">
              Tell me what you're building and I'll get back within two working
              days with next steps and a tailored estimate.
            </p>
          </FadeUp>

          {sent ? (
            <FadeUp>
              <div
                role="status"
                className="glass mt-8 flex items-center gap-4 rounded-3xl p-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-[var(--hot)]">
                  <Check className="size-6" />
                </span>
                <div>
                  <p className="font-display text-xl uppercase tracking-wide text-white">
                    Message sent
                  </p>
                  <p className="text-sm text-white/80">
                    Thanks {values.name.split(" ")[0] || "there"} — I'll be in
                    touch very soon.
                  </p>
                </div>
              </div>
            </FadeUp>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name" className="text-white/90">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={values.name}
                    onChange={set("name")}
                    placeholder="Jane Doe"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <span className="text-xs text-white">{errors.name}</span>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email" className="text-white/90">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={set("email")}
                    placeholder="jane@studio.com"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <span className="text-xs text-white">{errors.email}</span>
                  )}
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="brief" className="text-white/90">
                  Project brief
                </Label>
                <textarea
                  id="brief"
                  rows={4}
                  value={values.brief}
                  onChange={set("brief")}
                  placeholder="A new brand and site for our fintech launch…"
                  aria-invalid={!!errors.brief}
                  className="w-full resize-none rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur-md outline-none transition-all duration-300 placeholder:text-white/60 focus-visible:border-white/70 focus-visible:bg-white/15 focus-visible:ring-[3px] focus-visible:ring-white/40 aria-invalid:border-[#ffd2c2] aria-invalid:ring-[#ffd2c2]/40"
                />
                {errors.brief && (
                  <span className="text-xs text-white">{errors.brief}</span>
                )}
              </div>

              <Button type="submit" size="lg" className="justify-self-start">
                Send brief <ArrowUpRight className="size-4" />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
