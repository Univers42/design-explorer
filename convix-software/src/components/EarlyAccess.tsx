import { useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, Check } from "lucide-react"
import { Reveal } from "./Reveal"
import { trustIcons } from "@/data"

type Errors = { name?: string; email?: string; agency?: string }

export function EarlyAccess() {
  const [form, setForm] = useState({ name: "", email: "", agency: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Please enter your name"
    if (!form.email.trim()) e.email = "Please enter your email"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address"
    if (!form.agency.trim()) e.agency = "Please enter your agency"
    return e
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (ev: React.ChangeEvent<HTMLInputElement>) => {
      setForm((f) => ({ ...f, [key]: ev.target.value }))
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    },
  })

  return (
    <section id="early-access" className="bg-[#f7f5f1] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <div className="overflow-hidden rounded-[28px] border border-neutral-200 bg-[#0b0f1a] shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* copy side */}
              <div className="relative p-8 sm:p-10">
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#ef4d23]/30 blur-3xl"
                />
                <span className="relative inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ef4d23]" />
                  Early access
                </span>
                <h2
                  className="relative mt-5 text-balance text-white"
                  style={{
                    fontSize: "clamp(26px, 4.5vw, 40px)",
                    lineHeight: 1.1,
                    fontWeight: 500,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Shaping{" "}
                  <span className="font-serif-italic">agencies</span> of tomorrow
                </h2>
                <p className="relative mt-4 text-[15px] leading-relaxed text-neutral-300">
                  Join the waitlist and we'll set up your workspace, migrate your
                  contacts and walk your team through Convix — free for the first
                  30 days.
                </p>

                <div className="relative mt-8 grid grid-cols-2 gap-3">
                  {trustIcons.map((t) => {
                    const Icon = t.icon
                    return (
                      <div
                        key={t.label}
                        className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5"
                      >
                        <Icon className="h-4 w-4 text-[#ef4d23]" />
                        <span className="text-[12px] text-neutral-200">
                          {t.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* form side */}
              <div className="bg-white p-8 sm:p-10">
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex h-full flex-col items-center justify-center text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ef4d23] text-white">
                      <Check className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 text-[20px] font-semibold text-neutral-900">
                      You're on the list
                    </h3>
                    <p className="mt-2 max-w-xs text-[14px] text-neutral-600">
                      Thanks {form.name.split(" ")[0] || "there"} — we'll email{" "}
                      <span className="font-medium text-neutral-900">
                        {form.email}
                      </span>{" "}
                      with your early-access invite shortly.
                    </p>
                    <button
                      onClick={() => {
                        setSent(false)
                        setForm({ name: "", email: "", agency: "" })
                      }}
                      className="mt-6 cursor-pointer text-[13px] font-medium text-[#ef4d23] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 rounded-sm"
                    >
                      Add another teammate
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={submit} noValidate className="flex flex-col gap-4">
                    <div>
                      <label
                        htmlFor="ea-name"
                        className="text-[13px] font-medium text-neutral-700"
                      >
                        Full name
                      </label>
                      <input
                        id="ea-name"
                        {...field("name")}
                        placeholder="Jordan Hayes"
                        aria-invalid={!!errors.name}
                        className="mt-1.5 w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-[14px] text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#ef4d23] focus:ring-2 focus:ring-[#ef4d23]/30 aria-[invalid=true]:border-red-400"
                      />
                      {errors.name && (
                        <p className="mt-1 text-[12px] text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ea-email"
                        className="text-[13px] font-medium text-neutral-700"
                      >
                        Work email
                      </label>
                      <input
                        id="ea-email"
                        type="email"
                        {...field("email")}
                        placeholder="you@agency.com"
                        aria-invalid={!!errors.email}
                        className="mt-1.5 w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-[14px] text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#ef4d23] focus:ring-2 focus:ring-[#ef4d23]/30 aria-[invalid=true]:border-red-400"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ea-agency"
                        className="text-[13px] font-medium text-neutral-700"
                      >
                        Agency name
                      </label>
                      <input
                        id="ea-agency"
                        {...field("agency")}
                        placeholder="Brightwell PR"
                        aria-invalid={!!errors.agency}
                        className="mt-1.5 w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-[14px] text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#ef4d23] focus:ring-2 focus:ring-[#ef4d23]/30 aria-[invalid=true]:border-red-400"
                      />
                      {errors.agency && (
                        <p className="mt-1 text-[12px] text-red-600">
                          {errors.agency}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="group mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#ef4d23] py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#d8421b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 focus-visible:ring-offset-2"
                    >
                      Request early access
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                    <p className="text-center text-[12px] text-neutral-400">
                      No credit card required. Unsubscribe anytime.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
