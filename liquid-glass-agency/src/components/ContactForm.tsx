import { useState } from "react"
import { motion } from "motion/react"
import { Check, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = Partial<Record<"name" | "email" | "message", string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const BUDGETS = ["< $10k", "$10k – $25k", "$25k – $50k", "$50k +"]

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    budget: BUDGETS[1],
    message: "",
  })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Please tell us your name."
    if (!values.email.trim()) e.email = "An email is required."
    else if (!EMAIL_RE.test(values.email.trim()))
      e.email = "That email doesn't look right."
    if (values.message.trim().length < 10)
      e.message = "A few more words, please (10+ characters)."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setStatus("sending")
    // Simulated async submit (no backend in this static build).
    window.setTimeout(() => setStatus("sent"), 1100)
  }

  const set = (k: keyof typeof values) => (
    ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k as keyof Errors])
      setErrors((er) => ({ ...er, [k]: undefined }))
  }

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center justify-center gap-4 py-12 text-center"
      >
        <div className="grid size-16 place-items-center rounded-full bg-white text-[#05070d]">
          <Check className="size-8" />
        </div>
        <h3 className="font-heading text-3xl text-white">Message received.</h3>
        <p className="max-w-sm text-white/70 text-pretty">
          Thank you, {values.name.split(" ")[0] || "there"}. A founder will be
          in touch within one business day to scope your project.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues({
              name: "",
              email: "",
              company: "",
              budget: BUDGETS[1],
              message: "",
            })
            setStatus("idle")
          }}
          className="liquid-glass mt-2 cursor-pointer rounded-full px-6 py-3 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          Send another
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className={cn("grid gap-5", compact ? "" : "sm:grid-cols-2")}>
        <div className="space-y-2">
          <Label htmlFor="cf-name" className="text-white/80">
            Name
          </Label>
          <Input
            id="cf-name"
            value={values.name}
            onChange={set("name")}
            placeholder="Ada Lovelace"
            aria-invalid={!!errors.name}
            className="text-white placeholder:text-white/40"
          />
          {errors.name && (
            <p className="text-xs text-red-300">{errors.name}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="cf-email" className="text-white/80">
            Email
          </Label>
          <Input
            id="cf-email"
            type="email"
            value={values.email}
            onChange={set("email")}
            placeholder="you@studio.com"
            aria-invalid={!!errors.email}
            className="text-white placeholder:text-white/40"
          />
          {errors.email && (
            <p className="text-xs text-red-300">{errors.email}</p>
          )}
        </div>
      </div>

      <div className={cn("grid gap-5", compact ? "" : "sm:grid-cols-2")}>
        <div className="space-y-2">
          <Label htmlFor="cf-company" className="text-white/80">
            Company <span className="text-white/40">(optional)</span>
          </Label>
          <Input
            id="cf-company"
            value={values.company}
            onChange={set("company")}
            placeholder="Studio name"
            className="text-white placeholder:text-white/40"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cf-budget" className="text-white/80">
            Budget
          </Label>
          <select
            id="cf-budget"
            value={values.budget}
            onChange={(e) =>
              setValues((v) => ({ ...v, budget: e.target.value }))
            }
            className="h-9 w-full cursor-pointer rounded-md border border-input bg-transparent px-3 text-sm text-white outline-none transition-[box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-white/40 [&>option]:bg-[#0b0f1a] [&>option]:text-white"
          >
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="cf-message" className="text-white/80">
          Project details
        </Label>
        <Textarea
          id="cf-message"
          value={values.message}
          onChange={set("message")}
          placeholder="Tell us about your brand, goals and timeline…"
          rows={4}
          aria-invalid={!!errors.message}
          className="text-white placeholder:text-white/40"
        />
        {errors.message && (
          <p className="text-xs text-red-300">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="liquid-glass-strong inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-medium text-white transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          "Send enquiry"
        )}
      </button>
    </form>
  )
}
