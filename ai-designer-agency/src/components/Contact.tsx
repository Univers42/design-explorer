import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; brief?: string }

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [budget, setBudget] = useState("")
  const [brief, setBrief] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): boolean => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "A valid email, please."
    if (brief.trim().length < 10) e.brief = "A sentence or two about the work."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setSent(true)
  }

  const budgets = ["< $10k", "$10–30k", "$30k+", "Retainer"]

  return (
    <section id="contact" className="section-invert">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left rail */}
          <div className="lg:col-span-5">
            <span className="mono-label text-white/50">(06) — Start a Project</span>
            <h2 className="mt-6 font-display text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">
              Let&apos;s make
              <br />
              <span className="italic font-normal">something</span>
              <br />
              monochrome.
            </h2>
            <p className="mt-8 max-w-sm font-body text-lg leading-relaxed text-white/70">
              Tell us about the work. We reply to every serious brief within two
              business days — no chatbots, no funnels.
            </p>
            <div className="mt-10 space-y-2">
              <p className="mono-label text-white/50">Direct</p>
              <a
                href="mailto:studio@mono.agency"
                className="font-display text-2xl font-bold underline decoration-1 underline-offset-4 transition-none hover:bg-white hover:text-black"
              >
                studio@mono.agency
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="flex h-full flex-col items-start justify-center border border-white bg-white p-10 text-black md:p-14">
                <span className="flex size-14 items-center justify-center bg-black text-white">
                  <Check className="size-7" />
                </span>
                <h3 className="mt-8 font-display text-4xl font-black tracking-tight">
                  Brief received.
                </h3>
                <p className="mt-4 max-w-md font-body text-lg leading-relaxed text-neutral-600">
                  Thank you, {name.split(" ")[0] || "friend"}. We&apos;ve logged
                  your project and will be in touch at{" "}
                  <span className="text-black underline decoration-1 underline-offset-2">
                    {email}
                  </span>{" "}
                  within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setName("")
                    setEmail("")
                    setBudget("")
                    setBrief("")
                    setErrors({})
                  }}
                  className="invert-hover-fill mono-label mt-10 px-6 py-4"
                >
                  Send Another →
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-col gap-7">
                <Field label="Name" error={errors.name}>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    className="bg-transparent border-white text-white placeholder:text-white/40 focus-visible:outline-white"
                  />
                </Field>

                <Field label="Email" error={errors.email}>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    aria-invalid={!!errors.email}
                    className="bg-transparent border-white text-white placeholder:text-white/40 focus-visible:outline-white"
                  />
                </Field>

                <div>
                  <span className="mono-label text-white/50">Budget</span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        aria-pressed={budget === b}
                        className={cn(
                          "mono-label border px-4 py-3 transition-none",
                          budget === b
                            ? "bg-white text-black border-white"
                            : "border-white text-white hover:bg-white hover:text-black"
                        )}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <Field label="Brief" error={errors.brief}>
                  <textarea
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="What are we making?"
                    rows={4}
                    aria-invalid={!!errors.brief}
                    className="w-full border border-white bg-transparent px-4 py-3 font-body text-base text-white outline-none placeholder:font-mono placeholder:text-sm placeholder:uppercase placeholder:tracking-[0.14em] placeholder:text-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                  />
                </Field>

                <button
                  type="submit"
                  className="mono-label flex items-center justify-center gap-3 bg-white px-6 py-5 text-black transition-none hover:bg-transparent hover:text-white border border-white"
                >
                  Send the Brief <ArrowRight className="size-4" />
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
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mono-label text-white/50">{label}</span>
      <div className="mt-3">{children}</div>
      {error && (
        <span className="mono-label mt-2 inline-block bg-white px-2 py-1 text-black">
          {error}
        </span>
      )}
    </label>
  )
}
