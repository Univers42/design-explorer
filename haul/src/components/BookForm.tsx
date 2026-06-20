import { useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2, PackageCheck } from "lucide-react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

type Errors = { name?: string; email?: string; from?: string; to?: string }

const LOAD_TYPES = ["Parcel", "Pallet", "Cold chain", "Freight"]

export function BookForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [load, setLoad] = useState("Parcel")

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const name = String(fd.get("name") || "").trim()
    const email = String(fd.get("email") || "").trim()
    const from = String(fd.get("from") || "").trim()
    const to = String(fd.get("to") || "").trim()

    const next: Errors = {}
    if (!name) next.name = "Tell us who's shipping."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Need a real email for the manifest."
    if (!from) next.from = "Where do we pick up?"
    if (!to) next.to = "Where's it going?"

    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <section id="book" className="border-b-[5px] border-ink bg-blue text-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-2 border-[3px] border-ink bg-acid px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink shadow-brutal-sm">
              <PackageCheck className="h-4 w-4" /> Book in 10 seconds
            </span>
            <h2 className="mt-6 font-display text-5xl leading-[0.88] text-white sm:text-6xl lg:text-7xl">
              GOT CARGO?
              <br />
              LET'S <span className="bg-acid px-2 text-ink">HAUL!</span>
            </h2>
            <p className="mt-6 max-w-md border-l-[5px] border-acid pl-4 font-sans text-lg text-white/85">
              Drop the details. Get a flat quote and a live carrier in seconds.
              No card needed to book the first run.
            </p>
            <ul className="mt-7 space-y-3 font-mono text-sm font-bold uppercase">
              {["Flat rate at checkout", "Bonded carriers only", "Proof or refund"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-acid" /> {t}
                  </li>
                )
              )}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-[5px] border-ink bg-paper text-ink shadow-brutal-lg">
            <div className="border-b-[4px] border-ink bg-ink px-5 py-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-acid">
                NEW MANIFEST // DRAFT
              </span>
            </div>

            {sent ? (
              <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
                <span className="grid h-16 w-16 place-items-center border-[4px] border-ink bg-acid shadow-brutal">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="font-display text-3xl">MANIFEST LOGGED!</h3>
                <p className="max-w-xs font-sans text-ink-soft">
                  A dispatcher is matching your haul to the nearest bonded
                  carrier. Check your inbox for the live ETA.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="press cursor-pointer border-[3px] border-ink bg-white px-5 py-2.5 font-display text-sm uppercase shadow-brutal-sm"
                >
                  Book another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5 p-6">
                <Field label="Your name" name="name" placeholder="Sam Rivera" error={errors.name} />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="dispatch@yourshop.com"
                  error={errors.email}
                />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Pick up" name="from" placeholder="Portland, OR" error={errors.from} />
                  <Field label="Drop off" name="to" placeholder="Seattle, WA" error={errors.to} />
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs font-bold uppercase tracking-widest">
                    Load type
                  </label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {LOAD_TYPES.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setLoad(t)}
                        className={cn(
                          "press cursor-pointer border-[3px] border-ink px-2 py-2 font-display text-xs uppercase shadow-brutal-sm",
                          load === t ? "bg-acid" : "bg-white"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="press flex w-full cursor-pointer items-center justify-center gap-2 border-[3px] border-ink bg-red px-6 py-4 font-display text-lg uppercase text-white shadow-brutal"
                >
                  Get my quote <ArrowRight className="h-5 w-5" />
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
  label,
  name,
  type = "text",
  placeholder,
  error,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  error?: string
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-xs font-bold uppercase tracking-widest"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={cn(
          "w-full border-[3px] border-ink bg-white px-4 py-3 font-sans text-base outline-none placeholder:text-ink-soft/50 focus:bg-acid/30",
          error && "bg-red/10"
        )}
      />
      {error && (
        <p className="mt-1.5 font-mono text-xs font-bold uppercase text-red">
          ▲ {error}
        </p>
      )}
    </div>
  )
}
