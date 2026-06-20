import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; company?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", company: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = (): Errors => {
    const next: Errors = {}
    if (!values.name.trim()) next.name = "Tell us your name."
    if (!values.email.trim()) next.email = "An email is required."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "That email doesn't look right."
    if (!values.company.trim()) next.company = "What's your store called?"
    return next
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) setSubmitted(true)
  }

  const field = (key: keyof typeof values) => ({
    value: values[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }))
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    },
  })

  const inputClass =
    "h-12 rounded-none border-0 border-b-[1.5px] border-ink bg-transparent px-0 text-lg shadow-none focus-visible:border-vermillion focus-visible:ring-0"

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36"
    >
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="flex items-center gap-3 text-ink/60">
            <span className="h-px w-10 bg-ink/30" />
            <span className="overline">Start in 60 seconds</span>
          </div>
          <h2 className="type-giant type-section mt-6 max-w-[12ch] text-ink">
            Send your{" "}
            <span className="text-vermillion">first invoice</span> today.
          </h2>
          <p className="mt-8 max-w-md text-lg text-muted-foreground">
            No card. No setup call. Drop your details and we'll have your
            account ready before you finish your coffee.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-[1.5px] border-ink bg-paper p-8 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-start gap-5 py-8">
                <span className="grid h-14 w-14 place-items-center bg-vermillion">
                  <Check className="size-7 text-white" />
                </span>
                <h3
                  className="text-3xl font-extrabold tracking-mega text-ink"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  You're in.
                </h3>
                <p className="max-w-sm text-muted-foreground">
                  Thanks, {values.name.split(" ")[0] || "there"} — we've
                  reserved {values.company.trim() || "your store"} on
                  ClearInvoice. Check {values.email} for the magic link.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setValues({ name: "", email: "", company: "" })
                  }}
                  className="overline mt-2 cursor-pointer border-b-[1.5px] border-ink pb-1 text-ink transition-colors hover:border-vermillion hover:text-vermillion"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-7">
                <div className="space-y-2">
                  <Label htmlFor="name" className="overline text-ink">
                    Your name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Mara Velez"
                    className={cn(inputClass)}
                    aria-invalid={!!errors.name}
                    {...field("name")}
                  />
                  {errors.name && (
                    <p className="text-sm text-vermillion">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="overline text-ink">
                    Work email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@store.com"
                    className={cn(inputClass)}
                    aria-invalid={!!errors.email}
                    {...field("email")}
                  />
                  {errors.email && (
                    <p className="text-sm text-vermillion">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="overline text-ink">
                    Store name
                  </Label>
                  <Input
                    id="company"
                    placeholder="Northbound Goods"
                    className={cn(inputClass)}
                    aria-invalid={!!errors.company}
                    {...field("company")}
                  />
                  {errors.company && (
                    <p className="text-sm text-vermillion">{errors.company}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-ink py-4 text-sm font-semibold text-paper transition-colors duration-200 hover:bg-vermillion"
                >
                  Claim my free account
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
