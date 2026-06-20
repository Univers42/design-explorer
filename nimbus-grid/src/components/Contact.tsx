import { useState, type FormEvent } from "react"
import { CheckCircle2, ArrowUpRight } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", company: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name."
    if (!values.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off."
    if (!values.message.trim()) e.message = "What capacity do you need?"
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    "w-full rounded-xl border border-line bg-glass/60 px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-muted/60 focus:border-accent-2 focus:ring-2 focus:ring-accent-2/40"

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-[1180px] px-4">
        <FadeUp>
          <div className="layer-card elev-4 grid-overlay relative overflow-hidden rounded-3xl">
            <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2">
              <div>
                <span className="eyebrow">Get started</span>
                <h2
                  className="mt-3 max-w-md font-normal leading-[1.05]"
                  style={{ fontSize: "clamp(26px,3vw,40px)" }}
                >
                  Provision your first encrypted pool.
                </h2>
                <p className="mt-4 max-w-md text-muted">
                  Tell us what you are storing and how fast it needs to move. We
                  will spin up a sandbox workspace and walk you through it.
                </p>
                <div className="mono mt-8 space-y-2 text-sm text-muted">
                  <div>sales@nimbusgrid.io</div>
                  <div>+1 (415) 555-0142</div>
                  <div>eu-central · us-east · ap-south</div>
                </div>
              </div>

              {sent ? (
                <div className="layer-card elev-3 flex flex-col items-start justify-center gap-3 rounded-2xl p-8">
                  <span className="float-badge grid size-12 place-items-center rounded-2xl bg-accent-2 text-bg">
                    <CheckCircle2 className="size-6" />
                  </span>
                  <h3 className="text-xl text-ink">Request received.</h3>
                  <p className="text-sm text-muted">
                    Thanks, {values.name.split(" ")[0] || "there"}. A solutions
                    engineer will email {values.email} within one business day with
                    your sandbox credentials.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setValues({ name: "", email: "", company: "", message: "" })
                    }}
                    className="mono focus-ring mt-2 cursor-pointer rounded-full border border-line px-4 py-2 text-xs uppercase tracking-widest text-ink hover:brightness-110"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mono mb-1.5 block text-[11px] uppercase tracking-widest text-muted">
                        Name
                      </label>
                      <input
                        id="c-name"
                        className={cn(field, errors.name && "border-red-400/70")}
                        placeholder="Ada Lovelace"
                        value={values.name}
                        onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-300">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-company" className="mono mb-1.5 block text-[11px] uppercase tracking-widest text-muted">
                        Company
                      </label>
                      <input
                        id="c-company"
                        className={field}
                        placeholder="Acme Systems"
                        value={values.company}
                        onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mono mb-1.5 block text-[11px] uppercase tracking-widest text-muted">
                      Work email
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      className={cn(field, errors.email && "border-red-400/70")}
                      placeholder="ada@acme.io"
                      value={values.email}
                      onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-300">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-message" className="mono mb-1.5 block text-[11px] uppercase tracking-widest text-muted">
                      What are you storing?
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      className={cn(field, "resize-none", errors.message && "border-red-400/70")}
                      placeholder="~40 TiB of media assets, eu-central, ~3 GB/s read..."
                      value={values.message}
                      onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-300">{errors.message}</p>}
                  </div>
                  <button
                    type="submit"
                    className="focus-ring elev-3 inline-flex items-center justify-center gap-2 rounded-full bg-accent-2 px-6 py-3 text-bg transition-transform hover:-translate-y-0.5"
                    style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}
                  >
                    Provision sandbox <ArrowUpRight className="size-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
