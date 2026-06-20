import { useState } from "react"
import { motion } from "motion/react"
import { CheckCircle2, ArrowRight } from "lucide-react"
import { SoftAccentButton } from "@/components/SoftPrimitives"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; company?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", company: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name."
    if (!values.email.trim()) e.email = "We need an email to reach you."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off."
    if (!values.company.trim()) e.company = "What's your business called?"
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (
    key: keyof typeof values,
    label: string,
    type = "text",
    placeholder = "",
  ) => (
    <div>
      <label
        htmlFor={key}
        className="mb-1.5 block text-sm font-semibold text-[#2a2f3a]"
      >
        {label}
      </label>
      <input
        id={key}
        name={key}
        type={type}
        value={values[key]}
        placeholder={placeholder}
        onChange={(e) => {
          setValues((v) => ({ ...v, [key]: e.target.value }))
          if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
        }}
        aria-invalid={!!errors[key]}
        className={cn(
          "soft-inset-field w-full rounded-xl px-4 py-3 text-[15px] text-[#202020] outline-none transition-all duration-200 placeholder:text-[#a3abba]",
          errors[key] && "ring-2 ring-[#D6452C]/60",
        )}
      />
      {errors[key] && (
        <p className="mt-1.5 text-xs font-medium text-[#D6452C]">
          {errors[key]}
        </p>
      )}
    </div>
  )

  return (
    <section id="start" className="scroll-mt-24 px-4 py-20">
      <div className="soft-float mx-auto max-w-[1000px] overflow-hidden rounded-[32px] p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D6452C]">
              Start free today
            </span>
            <h2 className="mt-3 text-balance text-4xl font-extrabold tracking-[-0.02em] text-[#202020] sm:text-5xl">
              Let's get you booked up
            </h2>
            <p className="mt-4 text-lg text-[#5b6473]">
              Create your booking page in minutes. No credit card, no setup
              fee — just a softer way to fill your calendar.
            </p>
            <ul className="mt-6 space-y-2.5 text-[15px] text-[#5b6473]">
              {[
                "14-day Pro trial, no card needed",
                "Migrate your existing bookings free",
                "Cancel anytime, keep your data",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-[#1f8f54]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="soft-raised rounded-[24px] p-7">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <span className="accent-raised mb-4 flex h-14 w-14 items-center justify-center rounded-2xl">
                  <CheckCircle2 className="h-7 w-7 text-white" />
                </span>
                <h3 className="text-xl font-bold text-[#202020]">
                  You're on the list!
                </h3>
                <p className="mt-2 max-w-xs text-sm text-[#5b6473]">
                  Thanks {values.name.split(" ")[0]} — we've sent setup
                  instructions to {values.email}. Welcome to BookedUp.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                {field("name", "Your name", "text", "Jordan Avery")}
                {field("email", "Work email", "email", "jordan@studio.com")}
                {field("company", "Business name", "text", "Avery Studio")}
                <SoftAccentButton type="submit" className="mt-2 w-full">
                  Create my booking page
                  <ArrowRight className="h-4 w-4" />
                </SoftAccentButton>
                <p className="text-center text-xs text-[#a3abba]">
                  By continuing you agree to our Terms & Privacy.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
