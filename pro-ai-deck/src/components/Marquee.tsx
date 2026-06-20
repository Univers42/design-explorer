import { Mic } from "lucide-react"

const commands = [
  "“Make a 7-slide pitch”",
  "“Add our traction numbers”",
  "“Translate to Japanese”",
  "“Generate a funnel diagram”",
  "“Make slide 3 bolder”",
  "“Summarize this PDF into 4 points”",
  "“Match our brand palette”",
  "“Next slide”",
]

export function Marquee() {
  return (
    <section aria-label="Example voice commands" className="overflow-hidden py-6">
      <div className="relative flex">
        <div className="animate-scroll flex shrink-0 items-center gap-4 pr-4">
          {[...commands, ...commands].map((c, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-white/60 px-4 py-2 text-sm font-medium text-secondary-foreground"
            >
              <Mic className="size-3.5 text-listening" />
              {c}
            </span>
          ))}
        </div>
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      </div>
    </section>
  )
}
