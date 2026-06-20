import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { ArrowUpRight, CheckCircle2, AlertTriangle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

type Errors = { name?: string; email?: string; wallet?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", wallet: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Handle required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "Valid email required"
    if (values.wallet && !/^0x[a-fA-F0-9]{6,}$/.test(values.wallet.trim()))
      e.wallet = "Must start with 0x"
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (key: keyof typeof values) => (ev: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: ev.target.value }))
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }))
  }

  return (
    <section id="contact" className="mx-auto w-full max-w-[1536px] px-3 py-10 md:px-5 md:py-20">
      <div className="relative grid items-center gap-8 overflow-hidden border border-border-neon bg-panel/40 p-7 chamfer-lg md:grid-cols-2 md:p-14">
        <div
          className="orb-pulse pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full blur-[90px]"
          style={{ background: "radial-gradient(circle, rgba(124,92,255,0.4), transparent 70%)" }}
        />
        {/* Left copy */}
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-neon-cyan neon-text">
            // REQUEST.ACCESS
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight text-ink md:text-5xl">
            Plug into the{" "}
            <span className="text-neon-magenta neon-text-magenta">stream</span>
          </h2>
          <p className="mt-4 max-w-md font-mono text-sm text-ink-dim">
            Get early access to Operator tier and a guided demo of Smart Vaults.
            We will route your invite within one block.
          </p>
          <ul className="mt-6 space-y-2 font-mono text-xs text-ink-dim">
            <li className="flex items-center gap-2">
              <span className="size-1.5 bg-neon-lime" /> Non-custodial onboarding
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 bg-neon-cyan" /> Priority finality lane
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 bg-neon-magenta" /> Dedicated relayer set
            </li>
          </ul>
        </div>

        {/* Right form */}
        <div className="relative">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease }}
              className="flex flex-col items-center justify-center gap-4 border border-neon-lime/50 bg-void/60 p-10 text-center chamfer"
              role="status"
            >
              <CheckCircle2 className="size-12 text-neon-lime neon-text-lime" />
              <p className="font-display text-lg font-bold uppercase text-ink">
                Invite queued
              </p>
              <p className="font-mono text-xs text-ink-dim">
                tx confirmed · we will reach {values.email} shortly.
              </p>
              <button
                onClick={() => {
                  setSent(false)
                  setValues({ name: "", email: "", wallet: "" })
                }}
                className="mt-2 cursor-pointer border border-border-neon bg-void/40 px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink hover:border-neon-cyan hover:text-neon-cyan chamfer-sm"
              >
                Send another
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="space-y-5 border border-border-neon bg-void/50 p-6 chamfer md:p-8"
            >
              <div className="space-y-2">
                <Label htmlFor="name" className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                  Handle
                </Label>
                <Input
                  id="name"
                  value={values.name}
                  onChange={field("name")}
                  placeholder="satoshi.eth"
                  aria-invalid={!!errors.name}
                  className="rounded-none border-border-neon bg-void font-mono text-ink placeholder:text-ink-faint focus-visible:border-neon-cyan focus-visible:ring-neon-cyan/40"
                />
                {errors.name && <FieldError msg={errors.name} />}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={field("email")}
                  placeholder="node@rivr.fi"
                  aria-invalid={!!errors.email}
                  className="rounded-none border-border-neon bg-void font-mono text-ink placeholder:text-ink-faint focus-visible:border-neon-cyan focus-visible:ring-neon-cyan/40"
                />
                {errors.email && <FieldError msg={errors.email} />}
              </div>

              <div className="space-y-2">
                <Label htmlFor="wallet" className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim">
                  Wallet <span className="text-ink-faint">(optional)</span>
                </Label>
                <Input
                  id="wallet"
                  value={values.wallet}
                  onChange={field("wallet")}
                  placeholder="0x71C7…F9aE"
                  aria-invalid={!!errors.wallet}
                  className="rounded-none border-border-neon bg-void font-mono text-ink placeholder:text-ink-faint focus-visible:border-neon-cyan focus-visible:ring-neon-cyan/40"
                />
                {errors.wallet && <FieldError msg={errors.wallet} />}
              </div>

              <button
                type="submit"
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-neon-cyan px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-void transition-all hover:shadow-[0_0_28px_rgba(0,240,255,0.65)] chamfer-sm"
              >
                Request Access
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function FieldError({ msg }: { msg: string }) {
  return (
    <p className={cn("flex items-center gap-1.5 font-mono text-[11px] text-neon-magenta")}>
      <AlertTriangle className="size-3.5" />
      {msg}
    </p>
  )
}
