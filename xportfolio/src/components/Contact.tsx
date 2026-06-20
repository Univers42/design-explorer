import { useState, type FormEvent } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; brief?: string }

const BUDGETS = ["< $12K", "$12–34K", "$34K+", "Retainer"] as const

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [budget, setBudget] = useState<string>("$12–34K")

  function validate(form: HTMLFormElement): Errors {
    const data = new FormData(form)
    const name = String(data.get("name") || "").trim()
    const email = String(data.get("email") || "").trim()
    const brief = String(data.get("brief") || "").trim()
    const next: Errors = {}
    if (name.length < 2) next.name = "Tell us who you are."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "A valid email, please."
    if (brief.length < 12) next.brief = "A sentence or two about the project."
    return next
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = validate(e.currentTarget)
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      e.currentTarget.reset()
      setBudget("$12–34K")
    }
  }

  return (
    <section id="contact" className="border-b border-line bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 py-16 lg:grid-cols-12 lg:py-24">
          {/* left: pitch */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-3">
              <span className="swiss-index text-sm text-accent">[08]</span>
              <span className="swiss-label text-paper/60">Start a project</span>
            </div>
            <h2 className="swiss-display text-[clamp(2.5rem,7vw,5.5rem)] text-paper">
              Let&apos;s build
              <br />
              <span className="text-accent">your brand.</span>
            </h2>
            <p className="mt-7 max-w-sm text-paper/70">
              Tell us a little about the work. We reply to every brief within two
              business days — no bots, no funnels.
            </p>

            <dl className="mt-10 space-y-5">
              <div className="border-t border-paper/20 pt-4">
                <dt className="swiss-label text-paper/50">Email</dt>
                <dd className="mt-1 text-lg">studio@brandly.design</dd>
              </div>
              <div className="border-t border-paper/20 pt-4">
                <dt className="swiss-label text-paper/50">Studio</dt>
                <dd className="mt-1 text-lg">Zürich · CET — remote worldwide</dd>
              </div>
            </dl>
          </div>

          {/* right: form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="flex h-full flex-col items-start justify-center border border-paper/25 p-10">
                <span className="flex size-14 items-center justify-center bg-accent">
                  <Check className="size-7 text-accent-ink" />
                </span>
                <h3 className="swiss-display mt-7 text-4xl text-paper">
                  Brief received
                </h3>
                <p className="mt-3 max-w-sm text-paper/70">
                  Thanks — we&apos;ve logged your project. Expect a real reply from
                  the studio within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="swiss-label mt-8 inline-flex items-center gap-2 text-accent transition-colors hover:text-paper cursor-pointer"
                >
                  Send another <ArrowRight className="size-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-7">
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <Field label="Name" error={errors.name} index="01">
                    <Input
                      name="name"
                      placeholder="Your name"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      className="text-paper border-paper/30 placeholder:text-paper/40 focus:border-accent"
                    />
                  </Field>
                  <Field label="Email" error={errors.email} index="02">
                    <Input
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      className="text-paper border-paper/30 placeholder:text-paper/40 focus:border-accent"
                    />
                  </Field>
                </div>

                {/* budget toggle group */}
                <div>
                  <div className="mb-3 flex items-baseline gap-3">
                    <span className="swiss-index text-xs text-accent">03</span>
                    <span className="swiss-label text-paper/60">Budget</span>
                  </div>
                  <div className="grid grid-cols-2 gap-px border border-paper/25 bg-paper/25 sm:grid-cols-4">
                    {BUDGETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={cn(
                          "px-2 py-3 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer",
                          budget === b
                            ? "bg-accent text-accent-ink"
                            : "bg-ink text-paper/70 hover:text-paper"
                        )}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="budget" value={budget} />
                </div>

                <Field label="Project brief" error={errors.brief} index="04">
                  <textarea
                    name="brief"
                    rows={4}
                    placeholder="What are you building?"
                    aria-invalid={!!errors.brief}
                    className={cn(
                      "w-full resize-none rounded-none border-0 border-b border-paper/30 bg-transparent px-0 py-2 text-base text-paper outline-none transition-colors",
                      "placeholder:font-mono placeholder:text-xs placeholder:uppercase placeholder:tracking-[0.14em] placeholder:text-paper/40",
                      "focus:border-accent",
                      errors.brief && "border-accent"
                    )}
                  />
                </Field>

                <button
                  type="submit"
                  className="group mt-2 inline-flex h-14 w-full items-center justify-center gap-4 border border-accent bg-accent font-mono text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-accent-ink transition-colors hover:bg-paper hover:border-paper hover:text-ink sm:w-auto sm:self-start sm:px-10 cursor-pointer"
                >
                  Send the brief
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  index,
  error,
  children,
}: {
  label: string
  index: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline gap-3">
        <span className="swiss-index text-xs text-accent">{index}</span>
        <span className="swiss-label text-paper/60">{label}</span>
      </span>
      {children}
      {error && (
        <span className="mt-2 block font-mono text-[0.66rem] uppercase tracking-[0.1em] text-accent">
          {error}
        </span>
      )}
    </label>
  )
}
