import { useState } from "react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Send } from "lucide-react"

type Errors = { name?: string; email?: string; team?: string }

export function Contact() {
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [values, setValues] = useState({ name: "", email: "", team: "1-10", msg: "" })

  const validate = (): boolean => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = "Tell us your name."
    if (!values.email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "That email looks off."
    if (!values.team) e.team = "Pick a team size."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true)
  }

  const field = (k: keyof typeof values, v: string) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k as keyof Errors]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const inputCls =
    "w-full border-[3px] border-ink bg-white px-4 py-3 text-base font-600 placeholder:text-ink/40 focus:outline-none focus:shadow-[4px_4px_0_0_#0e1014] focus:-translate-x-0.5 focus:-translate-y-0.5 transition-all"

  return (
    <section id="contact" className="px-3 py-20 sm:px-5 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="nb-border-thick bg-pop-blue p-6 shadow-[10px_10px_0_0_#0e1014] sm:p-10">
            {!sent ? (
              <>
                <span className="nb-tag bg-pop-yellow">// Get a demo</span>
                <h2 className="mt-5 text-4xl text-white sm:text-5xl">
                  See Kresna run on{" "}
                  <span className="bg-pop-yellow px-1.5 text-ink">your pipeline.</span>
                </h2>
                <p className="mt-3 max-w-lg text-base font-500 text-white/85">
                  Book a 20-minute walkthrough. We'll plug into a sandbox of your
                  data and show the automations live.
                </p>

                <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-700 text-white">
                        Name
                      </label>
                      <input
                        id="name"
                        className={inputCls}
                        placeholder="Jordan Rivera"
                        value={values.name}
                        onChange={(e) => field("name", e.target.value)}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p className="mt-1.5 inline-block border-2 border-ink bg-pop-yellow px-2 py-0.5 text-xs font-700">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-700 text-white">
                        Work email
                      </label>
                      <input
                        id="email"
                        type="email"
                        className={inputCls}
                        placeholder="jordan@company.com"
                        value={values.email}
                        onChange={(e) => field("email", e.target.value)}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p className="mt-1.5 inline-block border-2 border-ink bg-pop-yellow px-2 py-0.5 text-xs font-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="team" className="mb-1.5 block text-sm font-700 text-white">
                      Sales team size
                    </label>
                    <select
                      id="team"
                      className={inputCls + " cursor-pointer"}
                      value={values.team}
                      onChange={(e) => field("team", e.target.value)}
                    >
                      <option value="1-10">1–10 reps</option>
                      <option value="11-50">11–50 reps</option>
                      <option value="51-200">51–200 reps</option>
                      <option value="200+">200+ reps</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="msg" className="mb-1.5 block text-sm font-700 text-white">
                      What do you want to automate?{" "}
                      <span className="font-500 text-white/60">(optional)</span>
                    </label>
                    <textarea
                      id="msg"
                      rows={3}
                      className={inputCls + " resize-none"}
                      placeholder="Follow-ups are eating our whole day…"
                      value={values.msg}
                      onChange={(e) => field("msg", e.target.value)}
                    />
                  </div>

                  <Button type="submit" variant="default" size="lg" className="w-full sm:w-auto">
                    <Send className="size-5" strokeWidth={3} />
                    Book my demo
                  </Button>
                </form>
              </>
            ) : (
              <div className="py-8 text-center">
                <span className="mx-auto grid size-20 place-items-center border-[3px] border-ink bg-pop-yellow shadow-[6px_6px_0_0_#0e1014]">
                  <CheckCircle2 className="size-10" strokeWidth={2.5} />
                </span>
                <h2 className="mt-6 text-4xl text-white">You're on the list! 🎉</h2>
                <p className="mx-auto mt-3 max-w-md text-base font-500 text-white/85">
                  Thanks, {values.name.split(" ")[0] || "friend"} — we'll email{" "}
                  <span className="font-700 text-pop-yellow">{values.email}</span> within
                  one business day to schedule your walkthrough.
                </p>
                <Button
                  variant="white"
                  className="mt-7"
                  onClick={() => {
                    setSent(false)
                    setValues({ name: "", email: "", team: "1-10", msg: "" })
                  }}
                >
                  Send another
                </Button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
