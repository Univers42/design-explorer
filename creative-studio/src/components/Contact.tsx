import { useRef, useState } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react"
import { ArrowUpRight, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const ghostY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"])

  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "A valid email is required."
    if (values.message.trim().length < 10)
      e.message = "A little more detail, please (10+ chars)."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) {
      setSent(true)
      setValues({ name: "", email: "", message: "" })
    }
  }

  const field =
    (k: keyof typeof values) =>
    (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [k]: ev.target.value }))
      if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
    }

  return (
    <section
      id="contact"
      ref={ref}
      className="grain relative overflow-hidden bg-ink py-24 md:py-36"
    >
      {/* Parallax ghost headline */}
      <motion.span
        aria-hidden="true"
        className="display pointer-events-none absolute inset-x-0 top-0 select-none text-center text-[26vw] leading-none text-white/[0.03]"
        style={reduce ? undefined : { y: ghostY }}
      >
        WORK
      </motion.span>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1/4 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full blur-[140px]"
        style={{
          background: "radial-gradient(circle, rgba(94,14,215,0.5), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1100px] gap-12 px-5 sm:px-8 md:grid-cols-2 md:px-12">
        <div>
          <span className="eyebrow text-accent-soft">The Next Chapter</span>
          <h2 className="display mt-4 text-4xl uppercase text-foreground sm:text-5xl md:text-6xl">
            Work
            <br />
            With Us
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-foreground/70 md:text-base">
            Have a bold vision waiting for its first frame? Start a Story Sprint
            with the studio — tell us where you want the narrative to go.
          </p>
        </div>

        <div className="border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm md:p-9">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex min-h-[320px] flex-col items-center justify-center text-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white">
                <Check size={28} />
              </span>
              <h3 className="display mt-6 text-2xl uppercase text-foreground">
                Story Started
              </h3>
              <p className="mt-3 max-w-xs text-sm text-foreground/70">
                Thanks — we received your brief and will reply within two working
                days.
              </p>
              <Button
                onClick={() => setSent(false)}
                className="mt-7 cursor-pointer rounded-none bg-white/10 uppercase tracking-widest text-foreground hover:bg-white/20"
              >
                Send Another
              </Button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
              <div className="grid gap-2">
                <Label
                  htmlFor="name"
                  className="eyebrow text-foreground/70"
                >
                  Your Name
                </Label>
                <Input
                  id="name"
                  value={values.name}
                  onChange={field("name")}
                  placeholder="Jane Founder"
                  aria-invalid={!!errors.name}
                  className="rounded-none border-white/15 bg-white/5 text-foreground placeholder:text-foreground/30"
                />
                {errors.name && (
                  <span className="text-xs text-red-400">{errors.name}</span>
                )}
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="email"
                  className="eyebrow text-foreground/70"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={field("email")}
                  placeholder="jane@studio.com"
                  aria-invalid={!!errors.email}
                  className="rounded-none border-white/15 bg-white/5 text-foreground placeholder:text-foreground/30"
                />
                {errors.email && (
                  <span className="text-xs text-red-400">{errors.email}</span>
                )}
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="message"
                  className="eyebrow text-foreground/70"
                >
                  The Brief
                </Label>
                <textarea
                  id="message"
                  value={values.message}
                  onChange={field("message")}
                  rows={4}
                  placeholder="Tell us about your vision…"
                  aria-invalid={!!errors.message}
                  className="w-full resize-none border border-white/15 bg-white/5 px-3 py-2 text-sm text-foreground outline-none transition-[box-shadow] placeholder:text-foreground/30 focus-visible:ring-[3px] focus-visible:ring-accent-2/50"
                />
                {errors.message && (
                  <span className="text-xs text-red-400">{errors.message}</span>
                )}
              </div>

              <Button
                type="submit"
                className="group mt-2 cursor-pointer rounded-none bg-accent py-5 text-sm font-semibold uppercase tracking-widest text-white hover:bg-accent-2"
              >
                Start The Story
                <ArrowUpRight
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={18}
                />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
