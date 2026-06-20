import { useState } from "react"
import { ArrowUpRight, Check } from "lucide-react"
import { motion } from "motion/react"
import { Reveal } from "@/components/Reveal"
import { Parallax } from "@/components/Parallax"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; mission?: string }

/**
 * The CLIMAX — the final chapter and conversion moment. A working,
 * validated form ("write the next chapter") with success state, set
 * against the brightest ignition glow of the page (building intensity).
 */
export function ClimaxCta() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [mission, setMission] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!name.trim()) e.name = "Tell us who's calling."
    if (!email.trim()) e.email = "We need a way to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That email doesn't look right."
    if (!mission.trim()) e.mission = "Describe the payload or mission."
    return e
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  return (
    <section
      id="chapter-cta"
      className="relative scroll-mt-24 overflow-hidden py-28 md:py-40"
    >
      <Parallax speed={0.16} className="pointer-events-none absolute inset-0">
        <div className="ignition-glow absolute inset-x-0 bottom-[-20%] top-[10%] opacity-90" />
      </Parallax>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-14 px-6 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal from="left">
            <div className="mb-6 flex items-center gap-4 font-body text-xs uppercase tracking-[0.4em] text-muted-foreground">
              <span className="text-foreground">05</span>
              <span className="h-px w-12 div-line" />
              <span>Final Chapter · Your Launch</span>
            </div>
          </Reveal>
          <Reveal from="left" delay={80}>
            <h2 className="font-display text-[2.75rem] font-black leading-[0.9] tracking-tighter text-foreground md:text-7xl">
              WRITE THE
              <br />
              NEXT CHAPTER.
            </h2>
          </Reveal>
          <Reveal from="left" delay={160}>
            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-muted-foreground md:text-lg">
              Fifty years of launches led here — to your mission. Tell us where
              it needs to go, and our team will map it to the right vehicle and
              window. Every great story starts with a single ignition.
            </p>
          </Reveal>
        </div>

        <Reveal from="right" delay={120}>
          <div className="border border-nav-border bg-background/60 p-7 backdrop-blur-md md:p-9">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[20rem] flex-col items-center justify-center text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center bg-foreground text-background">
                  <Check className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-tight text-foreground">
                  Transmission received
                </h3>
                <p className="mt-3 max-w-sm font-body text-sm text-muted-foreground">
                  Thanks, {name.split(" ")[0] || "explorer"}. A NOVA mission
                  architect will reach out about your launch within two business
                  days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setName("")
                    setEmail("")
                    setMission("")
                    setErrors({})
                  }}
                  className="mt-8 cursor-pointer border border-nav-border px-5 py-2.5 font-body text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:border-foreground"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-6">
                <Field
                  id="name"
                  label="Name"
                  value={name}
                  onChange={setName}
                  error={errors.name}
                  placeholder="Your name"
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  error={errors.email}
                  placeholder="you@agency.org"
                />
                <div>
                  <Label
                    htmlFor="mission"
                    className="mb-2 block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    Mission brief
                  </Label>
                  <textarea
                    id="mission"
                    value={mission}
                    onChange={(e) => setMission(e.target.value)}
                    aria-invalid={!!errors.mission}
                    rows={4}
                    placeholder="Payload mass, target orbit, timeframe..."
                    className={cn(
                      "w-full resize-none border bg-transparent px-3 py-2 font-body text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-foreground/40 md:text-sm",
                      errors.mission
                        ? "border-story-ignition"
                        : "border-nav-border focus-visible:border-foreground"
                    )}
                  />
                  {errors.mission && (
                    <p className="mt-1.5 font-body text-xs text-story-ignition">
                      {errors.mission}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full cursor-pointer items-center justify-between bg-foreground py-1.5 pl-5 pr-1.5 font-body text-sm tracking-wide text-background transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  Begin the journey
                  <span className="flex h-10 w-10 items-center justify-center bg-background text-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <Label
        htmlFor={id}
        className="mb-2 block font-body text-xs uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        aria-invalid={!!error}
        onChange={(e) => onChange(e.target.value)}
        className={error ? "border-story-ignition" : undefined}
      />
      {error && (
        <p className="mt-1.5 font-body text-xs text-story-ignition">{error}</p>
      )}
    </div>
  )
}
