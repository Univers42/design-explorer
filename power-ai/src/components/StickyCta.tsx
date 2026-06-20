import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/* Persistent conversion bar — appears after the hero, hides near the final form */
export function StickyCta({ onCta }: { onCta: () => void }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const signup = document.querySelector("#signup")
      const nearSignup = signup
        ? signup.getBoundingClientRect().top < window.innerHeight * 1.1
        : false
      setShow(y > window.innerHeight * 0.9 && !nearSignup)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 transition-all duration-300",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      )}
    >
      <div className="mx-4 mb-3 flex max-w-3xl items-center justify-between gap-4 rounded-2xl border border-border bg-card/95 px-5 py-3 backdrop-blur-xl trust-shadow sm:mx-auto">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold tracking-tight">
            Ship 10× faster with Power AI
          </p>
          <p className="hidden truncate text-xs text-muted-foreground sm:block">
            Free forever · no card · live in 2 min
          </p>
        </div>
        <Button size="default" variant="cta" className="shrink-0" onClick={onCta}>
          Start free
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}
