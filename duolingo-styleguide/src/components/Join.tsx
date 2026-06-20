import { useState, type FormEvent } from "react"
import { motion } from "motion/react"
import { CheckCircle2, PartyPopper } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SectionLabel } from "@/components/SectionLabel"
import { Star, Circle, Cross } from "@/components/Shapes"

type Errors = { name?: string; email?: string; language?: string }

const LANGS = ["Spanish", "French", "Japanese", "German", "Italian", "Korean"]

export function Join() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [language, setLanguage] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us your name (2+ characters)."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email."
    if (!language) e.language = "Pick a language to start."
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  return (
    <section
      id="join"
      className="relative overflow-hidden border-b-[4px] border-ink bg-myellow py-20"
    >
      <Star className="animate-spin-slow absolute left-[6%] top-[14%] hidden md:block" size={60} />
      <Circle className="animate-bob absolute right-[8%] bottom-[16%] hidden md:block" color="#ff2d95" size={50} />
      <Cross className="absolute left-[40%] bottom-[10%] hidden lg:block" color="#6a5acd" size={40} />

      <div className="relative mx-auto max-w-[640px] px-4 sm:px-6">
        <SectionLabel chip="Join">start free</SectionLabel>

        <div className="m-card tilt-l bg-white p-8 sm:p-10">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="py-6 text-center"
            >
              <div className="mx-auto mb-5 grid size-16 place-items-center border-[3px] border-ink bg-duogreen [box-shadow:4px_4px_0_0_var(--ink)]">
                <PartyPopper className="size-8 text-white" />
              </div>
              <h3 className="text-2xl font-black lowercase text-ink">you&apos;re in!</h3>
              <p className="mt-2 font-semibold text-muted-foreground">
                Welcome, {name || "learner"}. Your {language} course is ready — let&apos;s
                build that streak. 🔥
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setSent(false)
                  setName("")
                  setEmail("")
                  setLanguage("")
                  setErrors({})
                }}
              >
                Sign up another
              </Button>
            </motion.div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name" className="text-xs font-extrabold uppercase tracking-widest text-ink">
                  Name
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Lily the Owl"
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <span className="text-sm font-bold text-duored">{errors.name}</span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-xs font-extrabold uppercase tracking-widest text-ink">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hello@duolingo.com"
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <span className="text-sm font-bold text-duored">{errors.email}</span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label className="text-xs font-extrabold uppercase tracking-widest text-ink">
                  I want to learn
                </Label>
                <div className="flex flex-wrap gap-2">
                  {LANGS.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setLanguage(l)}
                      aria-pressed={language === l}
                      className={`cursor-pointer border-[3px] border-ink px-3 py-2 text-sm font-extrabold transition-all [box-shadow:3px_3px_0_0_var(--ink)] hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none ${
                        language === l ? "bg-mhotpink text-white" : "bg-white text-ink"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                {errors.language && (
                  <span className="text-sm font-bold text-duored">{errors.language}</span>
                )}
              </div>

              <Button type="submit" size="lg" className="mt-2 w-full">
                <CheckCircle2 /> Create my account
              </Button>
              <p className="text-center text-xs font-semibold text-muted-foreground">
                Free forever. No credit card. Just a hungry green owl.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
