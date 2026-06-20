import { SectionLabel } from "@/components/SectionLabel"
import { Button } from "@/components/ui/button"
import { Circle, Triangle } from "@/components/Shapes"

const VARIANTS = [
  { v: "default" as const, label: "Primary" },
  { v: "pink" as const, label: "Accent" },
  { v: "yellow" as const, label: "Secondary" },
  { v: "blue" as const, label: "Info" },
  { v: "outline" as const, label: "Outline" },
  { v: "ghost" as const, label: "Ghost" },
]

export function Buttons() {
  return (
    <section
      id="buttons"
      className="relative overflow-hidden border-b-[4px] border-ink bg-mpurple/10 py-20"
    >
      <Circle className="absolute right-[8%] top-[12%] hidden md:block" color="#ffce5c" size={52} />
      <Triangle className="absolute left-[4%] bottom-[12%] hidden rotate-12 md:block" color="#2ec4b6" size={56} />
      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6">
        <SectionLabel chip="03 · Actions">buttons</SectionLabel>
        <p className="mb-10 max-w-xl text-lg font-semibold text-muted-foreground">
          Chunky outlines, hard offset shadows and a satisfying press: hover lifts the
          button, click slams it into its own shadow.
        </p>

        <div className="m-card grid grid-cols-1 gap-x-8 gap-y-7 bg-white p-8 sm:grid-cols-2 lg:grid-cols-3">
          {VARIANTS.map((b) => (
            <div key={b.v} className="flex flex-col items-start gap-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                {b.label}
              </span>
              <Button variant={b.v}>Continue</Button>
            </div>
          ))}

          <div className="flex flex-col items-start gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
              Sizes
            </span>
            <div className="flex flex-wrap items-end gap-3">
              <Button size="sm" variant="pink">
                Small
              </Button>
              <Button size="default" variant="pink">
                Default
              </Button>
              <Button size="lg" variant="pink">
                Large
              </Button>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
              Disabled
            </span>
            <Button disabled>Locked</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
