import { useState, type FormEvent } from "react"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FadeUp } from "@/components/FadeUp"

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="start" className="scroll-mt-24 px-5 py-24">
      <FadeUp className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card p-8 md:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl [background:radial-gradient(circle,var(--pink),transparent_70%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-40 blur-3xl [background:radial-gradient(circle,var(--blue),transparent_70%)]"
          />

          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Start creating <span className="text-gradient">free</span>
              </h2>
              <p className="mt-4 max-w-md text-white/65">
                Spin up your first cinematic shot in minutes. 7-day trial with
                render credits — no card required.
              </p>
            </div>

            {sent ? (
              <div className="rounded-2xl border border-pink/30 bg-white/5 p-8">
                <div className="grid size-12 place-items-center rounded-full bg-pink/15 text-pink">
                  <Check className="size-6" />
                </div>
                <h3 className="mt-4 text-2xl font-semibold">You're in</h3>
                <p className="mt-2 text-white/65">
                  Check your inbox — your studio access link is on the way.
                </p>
                <Button
                  onClick={() => setSent(false)}
                  variant="outline"
                  className="mt-6 cursor-pointer rounded-full border-white/15 bg-white/5 hover:bg-white/10 hover:text-white"
                >
                  Use another email
                </Button>
              </div>
            ) : (
              <form
                onSubmit={(e: FormEvent) => {
                  e.preventDefault()
                  setSent(true)
                }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="lx-name" className="text-white/70">
                    Name
                  </Label>
                  <Input id="lx-name" required placeholder="Alex Chen" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lx-email" className="text-white/70">
                    Work email
                  </Label>
                  <Input
                    id="lx-email"
                    type="email"
                    required
                    placeholder="alex@studio.com"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-gradient-to-r from-pink to-blue text-white hover:opacity-90"
                >
                  Start free trial
                  <ArrowRight />
                </Button>
                <p className="text-center text-xs text-white/45">
                  No card required · Cancel anytime
                </p>
              </form>
            )}
          </div>
        </div>
      </FadeUp>
    </section>
  )
}
