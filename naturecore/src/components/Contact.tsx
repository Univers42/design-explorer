import { useState, type FormEvent } from "react"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="start" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#064E3B] text-white shadow-xl">
        <div className="grid md:grid-cols-2">
          <div className="p-10 md:p-14">
            <h2 className="text-4xl font-bold tracking-tight-custom md:text-5xl">
              Get your free system design
            </h2>
            <p className="mt-4 max-w-md text-white/75">
              Tell us where you are. We'll model your ideal solar-plus-storage
              setup and email your savings forecast — no obligation.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-white/80">
              {[
                "No installer visit required",
                "Savings forecast within 24 hours",
                "Cancel anytime",
              ].map((x) => (
                <li key={x} className="flex items-center gap-3">
                  <Check className="size-4 text-[var(--gold)]" />
                  {x}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 text-foreground md:p-10">
            {sent ? (
              <div className="flex h-full flex-col items-start justify-center">
                <div className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-6" />
                </div>
                <h3 className="mt-4 text-2xl font-bold">You're all set</h3>
                <p className="mt-2 text-muted-foreground">
                  Your free design is on the way — check your inbox within 24
                  hours.
                </p>
                <Button
                  onClick={() => setSent(false)}
                  variant="outline"
                  className="mt-6 cursor-pointer rounded-full"
                >
                  Submit another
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
                  <Label htmlFor="nc-name">Full name</Label>
                  <Input id="nc-name" required placeholder="Jane Rivera" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nc-email">Email</Label>
                  <Input
                    id="nc-email"
                    type="email"
                    required
                    placeholder="jane@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nc-address">Home address</Label>
                  <Input
                    id="nc-address"
                    required
                    placeholder="123 Solar Avenue"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full cursor-pointer rounded-full"
                >
                  Get my free design
                  <ArrowRight />
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  By submitting you agree to our terms. We never sell your data.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
