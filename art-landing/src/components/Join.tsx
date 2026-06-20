import { useState } from "react"
import { motion } from "motion/react"
import { PartyPopper, AlertTriangle } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Errors = { name?: string; email?: string; handle?: string }

export function Join() {
  const [values, setValues] = useState({ name: "", email: "", handle: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "we need a name (or alias, we don't judge)"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "that email looks fake. try a real one."
    if (!values.handle.trim()) e.handle = "drop your @handle so we can find your art"
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const set = (k: keyof typeof values) => (ev: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  return (
    <section id="join" className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <FadeUp>
        <div className="relative border-[3px] border-ink bg-chaos-yellow p-6 shadow-hard-lg sm:p-10">
          <span className="absolute -left-3 -top-4 -rotate-6 border-[3px] border-ink bg-chaos-pink px-3 py-1 font-black text-xs uppercase shadow-hard">
            no waitlist gatekeeping
          </span>

          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-black text-5xl uppercase leading-[0.85] tracking-tighter sm:text-6xl">
                drop your
                <span className="font-shade block text-chaos-pink">first pixel</span>
              </h2>
              <p className="mt-4 max-w-sm font-mono text-base font-bold">
                claim your handle, get on the feral feed, and start selling to the
                loudest collectors online. free to start, no card.
              </p>
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 180, damping: 12 }}
                className="border-[3px] border-ink bg-chaos-green p-8 text-center shadow-hard"
                role="status"
              >
                <PartyPopper className="mx-auto size-12" />
                <h3 className="mt-3 font-black text-3xl uppercase">you're in!</h3>
                <p className="mt-2 font-mono text-sm font-bold">
                  welcome to the chaos, {values.name || "artist"}. check{" "}
                  <span className="bg-ink px-1 text-paper">{values.email}</span> for your
                  invite + sticker pack.
                </p>
                <Button
                  variant="ink"
                  className="mt-5"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", handle: "" })
                  }}
                >
                  drop another
                </Button>
              </motion.div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="flex flex-col gap-4 border-[3px] border-ink bg-paper p-6 shadow-hard"
              >
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="name">your name / alias</Label>
                  <Input
                    id="name"
                    value={values.name}
                    onChange={set("name")}
                    placeholder="glitch baby"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <FieldError msg={errors.name} />}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="email">email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={set("email")}
                    placeholder="you@feralmail.net"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <FieldError msg={errors.email} />}
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="handle">@handle</Label>
                  <Input
                    id="handle"
                    value={values.handle}
                    onChange={set("handle")}
                    placeholder="@morecore"
                    aria-invalid={!!errors.handle}
                  />
                  {errors.handle && <FieldError msg={errors.handle} />}
                </div>

                <Button type="submit" variant="blue" size="lg" className="mt-1 w-full">
                  claim my spot
                </Button>
              </form>
            )}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

function FieldError({ msg }: { msg: string }) {
  return (
    <p className="flex items-center gap-1.5 font-mono text-xs font-bold text-chaos-pink">
      <AlertTriangle className="size-3.5" />
      {msg}
    </p>
  )
}
