import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2, PartyPopper } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"

type Errors = { name?: string; email?: string; event?: string }

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", event: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name"
    if (!values.email.trim()) e.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Enter a valid email"
    if (!values.event.trim()) e.event = "Name your event"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (name: keyof typeof values, label: string, type = "text") => (
    <div>
      <label
        htmlFor={name}
        className="label mb-2 block text-xs"
      >
        {label}
      </label>
      <input
        id={name}
        type={type}
        value={values[name]}
        onChange={(e) => {
          setValues((v) => ({ ...v, [name]: e.target.value }))
          if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }))
        }}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-err` : undefined}
        className="block block-sm w-full bg-paper px-4 py-3 font-medium outline-none transition-all focus:-translate-x-[2px] focus:-translate-y-[2px] focus:shadow-[7px_7px_0_0_#bf00ff]"
        placeholder={label}
      />
      {errors[name] && (
        <p id={`${name}-err`} className="mt-2 text-sm font-bold text-pink">
          {errors[name]}
        </p>
      )}
    </div>
  )

  return (
    <section id="contact" className="snap-start scroll-mt-24 py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="block block-lg grid overflow-hidden bg-purple md:grid-cols-2">
          {/* left copy */}
          <div className="border-b-[3px] border-ink p-8 text-white md:border-b-0 md:border-r-[3px] md:p-10">
            <span className="label inline-block rounded-full border-[3px] border-ink bg-neon px-4 py-1.5 text-xs text-ink">
              Launch your event
            </span>
            <h2 className="display mt-5 text-[clamp(2rem,4vw,3rem)] uppercase">
              Spin up a
              <br />
              live block
              <br />
              in minutes.
            </h2>
            <p className="mt-5 max-w-sm font-medium text-white/80">
              Tell us about your conference and we'll set up your first vibrant
              dashboard — free to start, no card required.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {["bg-neon", "bg-cyan", "bg-sun", "bg-pink"].map((c) => (
                <span
                  key={c}
                  className={`size-10 rounded-full border-[3px] border-ink ${c}`}
                />
              ))}
              <span className="ml-1 text-sm font-bold text-white/80">
                +900 teams onboard
              </span>
            </div>
          </div>

          {/* right form */}
          <div className="bg-paper p-8 md:p-10">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col items-center justify-center text-center"
              >
                <span className="flex size-20 items-center justify-center rounded-2xl border-[3px] border-ink bg-neon">
                  <PartyPopper className="size-9 text-ink" strokeWidth={2.5} />
                </span>
                <h3 className="display mt-6 text-3xl uppercase">You're in!</h3>
                <p className="mt-3 max-w-xs font-medium text-ink/70">
                  Thanks {values.name.split(" ")[0]} — your PULSE workspace for{" "}
                  <strong>{values.event}</strong> is being built. Watch your
                  inbox at {values.email}.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", event: "" })
                  }}
                >
                  <CheckCircle2 strokeWidth={3} /> Submit another
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                {field("name", "Your name")}
                {field("email", "Work email", "email")}
                {field("event", "Event name")}
                <Button type="submit" variant="pink" size="lg" className="w-full">
                  Create my dashboard <ArrowRight strokeWidth={3} />
                </Button>
                <p className="text-center text-xs font-medium text-ink/50">
                  Free forever on Solo. No credit card required.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
