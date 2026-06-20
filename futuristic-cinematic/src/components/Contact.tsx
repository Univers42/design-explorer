import * as React from "react"
import { motion } from "motion/react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SplitReveal } from "./Kinetic"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; project?: string }

export function Contact() {
  const [values, setValues] = React.useState({
    name: "",
    email: "",
    project: "",
  })
  const [errors, setErrors] = React.useState<Errors>({})
  const [sent, setSent] = React.useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us who's directing."
    if (!values.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off."
    if (!values.project.trim()) e.project = "Describe the cut you want."
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const set = (k: keyof typeof values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
        <div className="mb-10 text-center">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-cyan uppercase">
            // Get access
          </p>
          <h2 className="font-display text-[clamp(2rem,6vw,4rem)] leading-[0.95] font-bold tracking-tight uppercase">
            <SplitReveal as="span" by="word" text="Start your cut" stagger={0.08} />
          </h2>
          <p className="mt-4 font-mono text-sm text-muted-foreground">
            Tell us about the piece. We'll spin up your render seat within a day.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-card p-7 md:p-10">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col items-center py-10 text-center"
              role="status"
            >
              <CheckCircle2 className="mb-5 size-14 text-cyan" />
              <h3 className="font-display text-xl font-bold tracking-tight uppercase">
                You're in the queue
              </h3>
              <p className="mt-3 max-w-sm font-mono text-sm text-muted-foreground">
                Thanks, {values.name.split(" ")[0] || "director"}. We'll email{" "}
                <span className="text-foreground">{values.email}</span> with your
                seat details shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false)
                  setValues({ name: "", email: "", project: "" })
                }}
                className="mt-7 cursor-pointer rounded-full border border-white/15 px-6 py-2.5 font-mono text-xs tracking-wide uppercase transition-colors hover:border-cyan hover:text-cyan focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                Send another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="name"
                  className="font-mono text-xs tracking-widest uppercase"
                >
                  Name
                </Label>
                <Input
                  id="name"
                  value={values.name}
                  onChange={set("name")}
                  placeholder="Ada Director"
                  aria-invalid={!!errors.name}
                  className={cn(
                    "h-11 rounded-lg border-white/15 bg-background font-mono text-foreground placeholder:text-muted-foreground/60",
                    errors.name && "border-destructive"
                  )}
                />
                {errors.name && (
                  <span className="font-mono text-xs text-destructive">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="email"
                  className="font-mono text-xs tracking-widest uppercase"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={set("email")}
                  placeholder="you@studio.com"
                  aria-invalid={!!errors.email}
                  className={cn(
                    "h-11 rounded-lg border-white/15 bg-background font-mono text-foreground placeholder:text-muted-foreground/60",
                    errors.email && "border-destructive"
                  )}
                />
                {errors.email && (
                  <span className="font-mono text-xs text-destructive">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="project"
                  className="font-mono text-xs tracking-widest uppercase"
                >
                  Your project
                </Label>
                <textarea
                  id="project"
                  value={values.project}
                  onChange={set("project")}
                  rows={4}
                  placeholder="A 15s kinetic title sequence for our launch film…"
                  aria-invalid={!!errors.project}
                  className={cn(
                    "w-full resize-none rounded-lg border border-white/15 bg-background px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-[color,box-shadow] placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    errors.project && "border-destructive"
                  )}
                />
                {errors.project && (
                  <span className="font-mono text-xs text-destructive">
                    {errors.project}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="group mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-cyan px-7 py-3.5 font-mono text-sm font-bold tracking-wide text-primary-foreground uppercase transition-all hover:shadow-[0_0_28px_-2px_rgba(0,229,255,0.7)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                Request access
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
