import { useState, type FormEvent } from "react"
import { ArrowUpRight, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const validate = (): boolean => {
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = "Please enter your name."
    if (!EMAIL_RE.test(form.email)) next.email = "Enter a valid email address."
    if (form.message.trim().length < 10)
      next.message = "Tell us a little more (10+ characters)."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSent(true)
  }

  return (
    <section id="contact" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4 gap-y-12 py-14 md:py-24">
          {/* Left statement */}
          <div className="col-span-12 lg:col-span-5">
            <span className="label flex items-center gap-3">
              <span className="inline-block size-2 bg-accent" />
              05 — Contact
            </span>
            <h2 className="mt-6 max-w-[14ch] font-display text-[36px] leading-[1.02] font-medium tracking-[-0.025em] text-ink md:text-[56px]">
              Lay your foundation with us.
            </h2>
            <p className="mt-6 max-w-[42ch] text-[15px] leading-relaxed text-mute">
              Tell us what you're building. An architect from the Digital Epoch
              team replies within one working day.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-px border border-line bg-line">
              {[
                ["Email", "build@epoch.dev"],
                ["Response", "< 24h"],
              ].map(([k, v]) => (
                <div key={k} className="bg-paper p-5">
                  <div className="label">{k}</div>
                  <div className="mt-2 font-mono text-[14px] text-ink">{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Reveal className="border border-line bg-paper p-7 md:p-10">
              {sent ? (
                <div className="flex flex-col items-start py-10">
                  <span className="flex size-12 items-center justify-center bg-accent text-white">
                    <Check className="size-6" strokeWidth={2.5} />
                  </span>
                  <h3 className="mt-7 font-display text-[26px] font-medium tracking-tight text-ink">
                    Message received.
                  </h3>
                  <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-mute">
                    Thanks, {form.name.split(" ")[0] || "there"}. Your note is on
                    its way to the team — expect a reply within one working day.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setForm({ name: "", email: "", message: "" })
                    }}
                    className="mt-8 cursor-pointer font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-ink underline-offset-4 hover:text-accent hover:underline"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form noValidate onSubmit={onSubmit} className="flex flex-col gap-7">
                  <Field label="Name" error={errors.name} htmlFor="name">
                    <Input
                      id="name"
                      placeholder="Ada Lovelace"
                      value={form.name}
                      onChange={(e) => set("name")(e.target.value)}
                      aria-invalid={!!errors.name}
                    />
                  </Field>

                  <Field label="Email" error={errors.email} htmlFor="email">
                    <Input
                      id="email"
                      type="email"
                      placeholder="ada@studio.com"
                      value={form.email}
                      onChange={(e) => set("email")(e.target.value)}
                      aria-invalid={!!errors.email}
                    />
                  </Field>

                  <Field
                    label="Message"
                    error={errors.message}
                    htmlFor="message"
                  >
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="What are you building?"
                      value={form.message}
                      onChange={(e) => set("message")(e.target.value)}
                      aria-invalid={!!errors.message}
                      className={cn(
                        "w-full resize-none rounded-none border border-line-soft bg-transparent px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-mute",
                        "focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                        errors.message && "border-accent"
                      )}
                    />
                  </Field>

                  <button
                    type="submit"
                    className="group mt-1 flex h-13 cursor-pointer items-center justify-center gap-2 bg-ink font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
                  >
                    Send message
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string
  error?: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="label mb-3 flex items-center justify-between"
      >
        {label}
        {error && <span className="text-accent normal-case">{error}</span>}
      </label>
      {children}
    </div>
  )
}
