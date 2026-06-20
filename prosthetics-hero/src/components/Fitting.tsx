import { useState } from "react"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; limb?: string }

const LIMBS = ["Below-knee", "Above-knee", "Trans-radial", "Partial-hand", "Not sure yet"]

export function Fitting() {
  const [form, setForm] = useState({ name: "", email: "", limb: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<"idle" | "loading" | "done">("idle")

  const validate = () => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = "Please enter your name."
    if (!form.email.trim()) e.email = "Please enter your email."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email looks off."
    if (!form.limb) e.limb = "Choose a limb type."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setState("loading")
    setTimeout(() => setState("done"), 900)
  }

  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  return (
    <section id="fitting" className="border-b py-10">
      <div className="mx-auto grid max-w-[1320px] grid-cols-12 gap-2 px-3 sm:px-4">
        {/* context panel */}
        <div className="panel col-span-12 lg:col-span-5">
          <div className="panel-head">
            <span>Request / free fitting</span>
            <span className="flex items-center gap-1.5 font-mono text-[9.5px] text-muted-foreground">
              <span className="status-dot animate-pulse-dot" style={{ background: "var(--green)" }} />
              accepting bookings
            </span>
          </div>
          <div className="p-4">
            <h2 className="text-[1.5rem] font-semibold tracking-tight">Book a free fitting</h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
              Twenty minutes, no cost, no commitment. We scan, we measure, and you leave with a clear plan and a timeline you can track on this very console.
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-2 border-t pt-3">
              {[
                ["20m", "first scan"],
                ["7–10d", "to walking"],
                ["0", "upfront cost"],
              ].map(([v, k]) => (
                <div key={k}>
                  <dd className="num text-[18px] font-semibold tabular-nums text-primary">{v}</dd>
                  <dt className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{k}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* form panel */}
        <div className="panel col-span-12 lg:col-span-7">
          <div className="panel-head">
            <span>Intake form</span>
            <span className="num text-[9.5px] tabular-nums text-muted-foreground">encrypted · TLS 1.3</span>
          </div>
          <div className="p-4">
            {state === "done" ? (
              <div
                role="status"
                className="flex flex-col items-start gap-2 rounded-md border border-green/40 bg-green/5 p-4"
              >
                <CheckCircle2 className="size-6 text-green" />
                <div className="text-[15px] font-semibold">Request received — case opened.</div>
                <p className="text-[12.5px] text-muted-foreground">
                  Thanks, {form.name.split(" ")[0] || "there"}. A specialist will reach you at{" "}
                  <span className="num">{form.email}</span> within one business day to schedule your scan.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: "", email: "", limb: "" })
                    setState("idle")
                  }}
                  className="mt-1 cursor-pointer rounded-md border bg-secondary px-3 py-1.5 text-[12px] font-medium hover:bg-accent"
                >
                  Submit another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name" className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Full name
                    </Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => set("name")(e.target.value)}
                      placeholder="Alex Okafor"
                      aria-invalid={!!errors.name}
                      className="h-9 rounded-md text-[13px]"
                    />
                    {errors.name && <p className="mt-1 text-[11px] text-destructive">{errors.name}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email" className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => set("email")(e.target.value)}
                      placeholder="you@email.com"
                      aria-invalid={!!errors.email}
                      className="h-9 rounded-md text-[13px]"
                    />
                    {errors.email && <p className="mt-1 text-[11px] text-destructive">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <Label className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Limb type
                  </Label>
                  <div className="flex flex-wrap gap-1.5">
                    {LIMBS.map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => set("limb")(l)}
                        className={cn(
                          "cursor-pointer rounded-md border px-2.5 py-1.5 text-[12px] transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none",
                          form.limb === l
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-secondary text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                  {errors.limb && <p className="mt-1 text-[11px] text-destructive">{errors.limb}</p>}
                </div>

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground transition-[filter] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none disabled:opacity-70 sm:w-auto"
                >
                  {state === "loading" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Submitting…
                    </>
                  ) : (
                    <>
                      Request my free fitting
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
                <p className="text-[10.5px] text-muted-foreground">
                  By submitting you agree to be contacted about your fitting. We never sell your data.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
