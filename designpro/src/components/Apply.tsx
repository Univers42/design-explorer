import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; track?: string; why?: string }

const TRACKS = ["Auditor", "Cohort", "Studio Team"]

export default function Apply() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [track, setTrack] = useState("")
  const [why, setWhy] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!name.trim()) e.name = "Tell us who’s applying."
    if (!email.trim()) e.email = "We need an email to reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That email looks off."
    if (!track) e.track = "Pick a track."
    if (why.trim().length < 12) e.why = "A sentence or two, please."
    return e
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field =
    "w-full rounded-sheet border border-ink bg-paper px-4 py-3 font-body text-ink placeholder:text-pencil-2 focus:bg-paper-2 focus-visible:outline-2 focus-visible:outline-ink"

  return (
    <section id="apply" className="border-t border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-px bg-paper-3 lg:grid-cols-2">
        {/* left: pitch on ink */}
        <div className="bg-ink px-5 py-16 text-paper sm:px-10 sm:py-24">
          <span className="label text-paper-3">Apply for next enrollment</span>
          <h2 className="mt-3 max-w-md font-display text-4xl font-medium leading-[0.95] text-paper sm:text-6xl">
            Reserve your seat in the next cohort.
          </h2>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-paper-3">
            Seats are limited and reviewed in order. Tell us a little about you
            and we’ll send the printed brief within two working days.
          </p>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-px border border-[rgba(253,251,247,0.25)] bg-[rgba(253,251,247,0.25)]">
            {[
              ["8000+", "launched"],
              ["92%", "placed"],
              ["40+", "partners"],
            ].map(([n, l]) => (
              <div key={l} className="bg-ink px-3 py-4">
                <div className="font-display text-2xl font-semibold text-paper">{n}</div>
                <div className="label mt-1 text-paper-3">{l}</div>
              </div>
            ))}
          </dl>
        </div>

        {/* right: the form on paper */}
        <div className="bg-paper px-5 py-16 text-ink sm:px-10 sm:py-24">
          {sent ? (
            <div className="page-in flex h-full flex-col items-start justify-center">
              <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-ink">
                <Check className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-3xl font-medium">
                Application received.
              </h3>
              <p className="mt-3 max-w-sm font-body text-ink-2">
                Thank you, {name.split(" ")[0] || "designer"}. Watch your inbox at{" "}
                <span className="font-mono text-sm">{email}</span> — your printed
                brief is on its way.
              </p>
              <button
                onClick={() => {
                  setSent(false)
                  setName("")
                  setEmail("")
                  setTrack("")
                  setWhy("")
                }}
                className="mt-8 inline-flex items-center gap-2 border-b border-ink pb-0.5 font-mono text-xs uppercase tracking-widest hover:text-stamp"
              >
                Submit another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="name" className="label mb-2 block">
                  Full name
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={cn(field, errors.name && "border-stamp")}
                  placeholder="Ada Lovelace"
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="mt-1.5 font-mono text-xs text-stamp">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="label mb-2 block">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={cn(field, errors.email && "border-stamp")}
                  placeholder="ada@studio.com"
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p className="mt-1.5 font-mono text-xs text-stamp">{errors.email}</p>
                )}
              </div>

              <div>
                <span className="label mb-2 block">Track</span>
                <div className="grid grid-cols-3 gap-px border border-ink bg-ink">
                  {TRACKS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTrack(t)}
                      className={cn(
                        "bg-paper px-2 py-3 font-mono text-[0.65rem] uppercase tracking-widest transition-none",
                        track === t ? "bg-ink text-paper" : "text-ink hover:bg-paper-2"
                      )}
                      aria-pressed={track === t}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                {errors.track && (
                  <p className="mt-1.5 font-mono text-xs text-stamp">{errors.track}</p>
                )}
              </div>

              <div>
                <label htmlFor="why" className="label mb-2 block">
                  Why DesignPro?
                </label>
                <textarea
                  id="why"
                  value={why}
                  onChange={(e) => setWhy(e.target.value)}
                  rows={4}
                  className={cn(field, "resize-none", errors.why && "border-stamp")}
                  placeholder="What are you trying to build, and where are you stuck?"
                  aria-invalid={!!errors.why}
                />
                {errors.why && (
                  <p className="mt-1.5 font-mono text-xs text-stamp">{errors.why}</p>
                )}
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 font-mono text-xs uppercase tracking-widest text-paper transition-none hover:bg-stamp"
              >
                Send application
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
              </button>
              <p className="text-center font-body text-xs italic text-pencil">
                No spam. We reply by hand.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
