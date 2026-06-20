import { useState, type FormEvent } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; message?: string }

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name."
    if (!values.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off."
    if (values.message.trim().length < 8)
      e.message = "A few more words, please."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true)
  }

  const field =
    "w-full neu-inset rounded-2xl px-5 py-3.5 text-[15px] text-ink placeholder:text-ink-faint outline-none transition-all focus:neu-inset-sm"

  return (
    <section id="contact" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <div className="neu-plate rounded-[40px] p-8 sm:p-12">
            <div className="mx-auto mb-9 max-w-xl text-center">
              <span className="neu-inset-sm inline-flex rounded-full px-4 py-2 text-[13px] font-semibold text-ink-soft">
                Get started
              </span>
              <h2 className="mt-5 text-balance text-[30px] font-extrabold tracking-tight text-ink sm:text-[38px]">
                Bring your hands. We'll bring the surface.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                Tell us what you're making — we'll set you up with the right
                soft-touch plan.
              </p>
            </div>

            {sent ? (
              <div className="mx-auto max-w-md text-center">
                <span className="neu-coin mx-auto mb-5 flex size-16 items-center justify-center rounded-full">
                  <CheckCircle2 className="size-8 text-accent" />
                </span>
                <h3 className="text-[22px] font-bold text-ink">
                  Pressed and sent.
                </h3>
                <p className="mt-2 text-[15px] text-ink-soft">
                  Thanks, {values.name.split(" ")[0] || "friend"} — we'll be in
                  touch at {values.email} shortly.
                </p>
                <Button
                  variant="soft"
                  className="mt-7"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", message: "" })
                    setErrors({})
                  }}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={onSubmit}
                className="mx-auto grid max-w-2xl gap-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-[13px] font-semibold text-ink-soft"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      className={cn(field, errors.name && "text-ink")}
                      placeholder="Robin Maker"
                      value={values.name}
                      aria-invalid={!!errors.name}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, name: e.target.value }))
                      }
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[12px] font-medium text-accent">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-[13px] font-semibold text-ink-soft"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={field}
                      placeholder="robin@studio.com"
                      value={values.email}
                      aria-invalid={!!errors.email}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, email: e.target.value }))
                      }
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[12px] font-medium text-accent">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-[13px] font-semibold text-ink-soft"
                  >
                    What are you making?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className={cn(field, "resize-none")}
                    placeholder="A wellness brand, a motion reel, a soft little dashboard…"
                    value={values.message}
                    aria-invalid={!!errors.message}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, message: e.target.value }))
                    }
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[12px] font-medium text-accent">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <Send className="size-4" />
                  Send it over
                </Button>
              </form>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
