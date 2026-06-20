import * as React from "react"
import { Reveal, SectionHead } from "./Reveal"

type Errors = { name?: string; email?: string; msg?: string }

export function Contact() {
  const [values, setValues] = React.useState({ name: "", email: "", msg: "" })
  const [errors, setErrors] = React.useState<Errors>({})
  const [sent, setSent] = React.useState(false)

  function validate(v: typeof values): Errors {
    const e: Errors = {}
    if (!v.name.trim()) e.name = "name is required"
    if (!v.email.trim()) e.email = "email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
      e.email = "invalid email format"
    if (!v.msg.trim()) e.msg = "message is required"
    return e
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate(values)
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
    }
  }

  function field(name: keyof typeof values, value: string) {
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-2xl px-4">
        <SectionHead
          kicker="terra contact --new"
          title="open a session"
          sub="Tell us what you're mapping. An ops engineer replies within one business day."
        />

        <Reveal>
          <div className="panel overflow-hidden">
            <div className="flex items-center gap-2 border-b border-green-dim px-4 py-2 text-xs text-green-dim">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 border border-red" />
                <span className="h-2.5 w-2.5 border border-amber" />
                <span className="h-2.5 w-2.5 border border-green" />
              </span>
              <span className="ml-2">terra@geo: ~/contact</span>
            </div>

            {sent ? (
              <div
                className="p-8 font-mono text-sm"
                role="status"
                aria-live="polite"
              >
                <p className="text-green">
                  <span className="text-green-dim">$</span> terra contact --send
                </p>
                <p className="mt-3 text-green glow">
                  ✓ message transmitted to ops-mesh
                </p>
                <p className="mt-1 text-muted-foreground">
                  → ticket #TG-{Math.floor(1000 + Math.random() * 9000)} opened
                  for{" "}
                  <span className="text-amber">{values.email}</span>
                </p>
                <p className="mt-1 text-muted-foreground">
                  → expected response: &lt; 24h
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", msg: "" })
                  }}
                  className="mt-6 cursor-pointer border border-green-dim px-4 py-2 text-green transition-all hover:border-green hover:bg-green/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-green"
                >
                  [ new_message ]
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5 p-6">
                <Row
                  id="name"
                  label="--name"
                  value={values.name}
                  onChange={(v) => field("name", v)}
                  error={errors.name}
                  placeholder="ada lovelace"
                />
                <Row
                  id="email"
                  type="email"
                  label="--email"
                  value={values.email}
                  onChange={(v) => field("email", v)}
                  error={errors.email}
                  placeholder="ada@cartostack.io"
                />
                <div>
                  <label
                    htmlFor="msg"
                    className="mb-1 block text-xs text-green-dim"
                  >
                    --message
                  </label>
                  <textarea
                    id="msg"
                    rows={4}
                    value={values.msg}
                    onChange={(e) => field("msg", e.target.value)}
                    aria-invalid={!!errors.msg}
                    placeholder="we're mapping wildfire risk across 3 states..."
                    className="w-full resize-none border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-green focus-visible:ring-1 focus-visible:ring-green"
                  />
                  {errors.msg && (
                    <p className="mt-1 text-xs text-red">! {errors.msg}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer border border-green bg-green px-4 py-3 text-sm font-bold text-primary-foreground shadow-[4px_4px_0_0_rgba(51,255,0,0.3)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_rgba(51,255,0,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
                >
                  [ transmit_message ]
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Row({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  placeholder?: string
  type?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs text-green-dim">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        placeholder={placeholder}
        className="h-10 w-full border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-green focus-visible:ring-1 focus-visible:ring-green"
      />
      {error && <p className="mt-1 text-xs text-red">! {error}</p>}
    </div>
  )
}
