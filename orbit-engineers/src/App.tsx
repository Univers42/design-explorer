import { useState } from "react"
import { AnimatePresence } from "motion/react"
import { Cursor } from "@/components/Cursor"
import { VideoBg } from "@/components/VideoBg"
import { Nav } from "@/components/Nav"
import { Section0 } from "@/sections/Section0"
import { Section1 } from "@/sections/Section1"
import { Section2 } from "@/sections/Section2"

const SECTIONS = ["Industries", "Projects", "Insights"]

export default function App() {
  const [active, setActive] = useState(0)
  const go = (i: number) => setActive(Math.max(0, Math.min(SECTIONS.length - 1, i)))

  return (
    <div className="relative h-screen w-screen overflow-hidden font-sans text-foreground">
      <Cursor />
      <VideoBg active={active} />
      <Nav onGo={go} />

      {/* Vertical section rail — cursor-magnetic dots, right edge */}
      <div
        className="fixed right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 sm:flex"
        aria-label="Section navigation"
      >
        {SECTIONS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => go(i)}
            data-magnetic
            data-cursor={String(i + 1).padStart(2, "0")}
            aria-label={`Go to ${label}`}
            aria-current={active === i}
            className="group relative grid size-6 place-items-center outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
          >
            <span
              className={
                active === i
                  ? "size-2.5 rounded-full bg-primary shadow-[0_0_14px_hsl(199_89%_60%/0.9)] transition-all"
                  : "size-1.5 rounded-full bg-white/45 transition-all group-hover:bg-white"
              }
            />
          </button>
        ))}
      </div>

      {/* Cinematic section switcher */}
      <main className="relative z-10 h-full w-full">
        <AnimatePresence mode="wait">
          {active === 0 && <Section0 key="s0" onGo={go} />}
          {active === 1 && <Section1 key="s1" onGo={go} />}
          {active === 2 && <Section2 key="s2" onGo={go} />}
        </AnimatePresence>
      </main>
    </div>
  )
}
