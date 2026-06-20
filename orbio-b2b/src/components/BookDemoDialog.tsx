import * as React from "react"
import { CheckCircle2, Loader2, AlertCircle, CalendarCheck } from "lucide-react"
import { motion } from "motion/react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Field = "name" | "email" | "company"
type Errors = Partial<Record<Field, string>>
type Status = "idle" | "submitting" | "success"

function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = "Please enter your name."
  else if (values.name.trim().length < 2) errors.name = "That name looks too short."

  if (!values.email.trim()) errors.email = "Please enter your work email."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Enter a valid email address."

  if (!values.company.trim()) errors.company = "Please tell us your company."
  return errors
}

export function BookDemoDialog({
  children,
  triggerClassName,
}: {
  children?: React.ReactNode
  triggerClassName?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [values, setValues] = React.useState<Record<Field, string>>({
    name: "",
    email: "",
    company: "",
  })
  const [errors, setErrors] = React.useState<Errors>({})
  const [touched, setTouched] = React.useState<Partial<Record<Field, boolean>>>({})
  const [status, setStatus] = React.useState<Status>("idle")

  function reset() {
    setValues({ name: "", email: "", company: "" })
    setErrors({})
    setTouched({})
    setStatus("idle")
  }

  function onChange(field: Field, value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field]) {
      setErrors(validate(next))
    }
  }

  function onBlur(field: Field) {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate(values))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, company: true })
    if (Object.keys(found).length > 0) {
      const first = document.querySelector<HTMLInputElement>('[data-invalid="true"]')
      first?.focus()
      return
    }
    setStatus("submitting")
    await new Promise((r) => setTimeout(r, 1400))
    setStatus("success")
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (!o) setTimeout(reset, 200)
      }}
    >
      <DialogTrigger asChild>
        {children ?? (
          <Button variant="brand" size="lg" className={triggerClassName}>
            <CalendarCheck className="size-4" />
            Book a demo
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center gap-4 py-6 text-center"
          >
            <div className="flex size-14 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="size-8 text-success" />
            </div>
            <div>
              <h3 className="text-lg font-bold">You're all set, {values.name.split(" ")[0]}!</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                A product specialist will reach out to{" "}
                <span className="font-medium text-foreground">{values.email}</span> within one
                business day to schedule your personalized Orbio demo.
              </p>
            </div>
            <Button variant="outline" onClick={() => setOpen(false)} className="mt-2">
              Done
            </Button>
          </motion.div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Book your Orbio demo</DialogTitle>
              <DialogDescription>
                See how one platform replaces your whole stack. No credit card, 30 minutes.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={onSubmit} noValidate className="grid gap-4">
              <FieldRow
                id="demo-name"
                label="Full name"
                field="name"
                value={values.name}
                error={touched.name ? errors.name : undefined}
                onChange={onChange}
                onBlur={onBlur}
                placeholder="Jordan Lee"
                autoComplete="name"
              />
              <FieldRow
                id="demo-email"
                label="Work email"
                field="email"
                type="email"
                value={values.email}
                error={touched.email ? errors.email : undefined}
                onChange={onChange}
                onBlur={onBlur}
                placeholder="jordan@company.com"
                autoComplete="email"
              />
              <FieldRow
                id="demo-company"
                label="Company"
                field="company"
                value={values.company}
                error={touched.company ? errors.company : undefined}
                onChange={onChange}
                onBlur={onBlur}
                placeholder="Acme Inc."
                autoComplete="organization"
              />
              <Button
                type="submit"
                variant="brand"
                size="lg"
                disabled={status === "submitting"}
                className="mt-1 w-full"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Scheduling…
                  </>
                ) : (
                  "Request my demo"
                )}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                By submitting you agree to Orbio's privacy policy.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

function FieldRow({
  id,
  label,
  field,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  placeholder,
  autoComplete,
}: {
  id: string
  label: string
  field: Field
  value: string
  error?: string
  onChange: (f: Field, v: string) => void
  onBlur: (f: Field) => void
  type?: string
  placeholder?: string
  autoComplete?: string
}) {
  const invalid = Boolean(error)
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>
        {label} <span className="text-destructive">*</span>
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={invalid}
        data-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        onChange={(e) => onChange(field, e.target.value)}
        onBlur={() => onBlur(field)}
      />
      {invalid && (
        <p
          id={`${id}-error`}
          role="alert"
          className={cn("flex items-center gap-1 text-xs font-medium text-destructive")}
        >
          <AlertCircle className="size-3.5" />
          {error}
        </p>
      )}
    </div>
  )
}
