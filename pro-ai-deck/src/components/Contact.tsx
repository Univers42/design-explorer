import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Mic, Check, AudioLines } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Waveform } from "@/components/Waveform"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string }

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [use, setUse] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = "Tell us what to call you."
    if (!emailRe.test(email)) e.email = "Enter a valid email address."
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSent(true)
    }
  }

  return (
    <section id="start" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="ambient-card grid overflow-hidden rounded-[2.5rem] md:grid-cols-2">
          {/* left ambient panel */}
          <div className="relative flex flex-col justify-between gap-8 bg-primary p-8 text-primary-foreground md:p-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-medium">
                <span className="listening-pulse grid size-2.5 place-items-center rounded-full bg-white" />
                Early access
              </span>
              <h2 className="font-display mt-5 text-4xl font-bold tracking-tightest md:text-[2.75rem] md:leading-[1.02]">
                Talk your next deck into being.
              </h2>
              <p className="mt-4 text-pretty text-primary-foreground/85">
                Join the voice-first studio. We'll send your invite and a 90-second
                demo you can drive with your voice.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="voice-halo grid size-16 shrink-0 place-items-center rounded-full bg-white/20 text-white">
                <AudioLines className="size-7" />
              </span>
              <Waveform active tone="voice" height={40} bars={16} />
            </div>
          </div>

          {/* right: form / success */}
          <div className="p-8 md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <span className="speaking-dot grid size-16 place-items-center rounded-full bg-speaking text-white">
                    <Check className="size-8" />
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight">
                    You're on the list
                  </h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">
                    Thanks {name.split(" ")[0]} — your voice-first invite is on its
                    way to {email}. Time to start talking.
                  </p>
                  <Button
                    onClick={() => {
                      setSent(false)
                      setName("")
                      setEmail("")
                      setUse("")
                    }}
                    variant="outline"
                    className="mt-6 cursor-pointer rounded-full"
                  >
                    Send another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={onSubmit}
                  noValidate
                  className="flex h-full flex-col gap-5"
                >
                  <div>
                    <Label htmlFor="name" className="mb-2">
                      Your name
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      aria-invalid={!!errors.name}
                      className="h-12 rounded-xl"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-sm text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email" className="mb-2">
                      Work email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ada@studio.com"
                      aria-invalid={!!errors.email}
                      className="h-12 rounded-xl"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-sm text-destructive">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="use" className="mb-2">
                      What will you pitch?{" "}
                      <span className="font-normal text-muted-foreground">
                        (optional)
                      </span>
                    </Label>
                    <Input
                      id="use"
                      value={use}
                      onChange={(e) => setUse(e.target.value)}
                      placeholder="Seed round · sales · class"
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className={cn(
                      "mt-1 h-13 cursor-pointer rounded-full text-base"
                    )}
                  >
                    <Mic className="size-5" /> Request my voice invite
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    We'll only email about your access. No spam, ever.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
