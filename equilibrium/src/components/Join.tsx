import { useState, type FormEvent } from "react"
import { Check, Stamp } from "lucide-react"

export default function Join() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [sent, setSent] = useState(false)

  const validate = () => {
    const e: { name?: string; email?: string } = {}
    if (name.trim().length < 2) e.name = "Please sign your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "A real address, for your first leaf."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true)
  }

  return (
    <section id="join" className="border-t-[1.5px] border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="sheet relative p-8 sm:p-12">
          {/* corner postage stamp */}
          <div className="absolute -right-3 -top-3 hidden rotate-6 border-[1.5px] border-stamp bg-paper p-2 sm:block">
            <span className="grid size-12 place-items-center border border-dashed border-stamp text-stamp">
              <Stamp size={20} />
            </span>
          </div>

          {!sent ? (
            <>
              <span className="label-mono stamp">§ Subscribe to the daily</span>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Get your first
                <br />
                page printed free.
              </h2>
              <p className="mt-4 max-w-md font-body text-lg text-pencil">
                Leave your name and we will set tomorrow’s morning leaf aside for
                you. One email, no list, no noise.
              </p>

              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="label-mono mb-2 block text-ink"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Signed,"
                    className="w-full border-b-[1.5px] border-ink bg-transparent px-1 py-2.5 font-body text-lg text-ink placeholder:text-faint focus:outline-none focus:border-stamp"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-xs text-stamp">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="label-mono mb-2 block text-ink"
                  >
                    Where to send the leaf
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@quiet.inbox"
                    className="w-full border-b-[1.5px] border-ink bg-transparent px-1 py-2.5 font-body text-lg text-ink placeholder:text-faint focus:outline-none focus:border-stamp"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-xs text-stamp">
                      {errors.email}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="ink-btn ink-btn-solid w-full cursor-pointer sm:w-auto"
                >
                  Reserve my page
                </button>
              </form>
            </>
          ) : (
            <div className="py-6 text-center">
              <span className="mx-auto grid size-16 place-items-center border-[1.5px] border-ink bg-ink text-paper">
                <Check size={30} strokeWidth={2.5} />
              </span>
              <h2 className="mt-6 font-display text-4xl font-medium tracking-tight">
                Pressed and set.
              </h2>
              <p className="mx-auto mt-3 max-w-md font-body text-lg text-pencil">
                Thank you, <span className="font-medium text-ink">{name}</span>.
                Your first leaf is on its way to{" "}
                <span className="font-mono text-ink">{email}</span>. Open it
                tomorrow at dawn.
              </p>
              <button
                onClick={() => {
                  setSent(false)
                  setName("")
                  setEmail("")
                  setErrors({})
                }}
                className="ink-btn ink-btn-ghost mt-7 cursor-pointer"
              >
                Reserve another
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
