import {
  Radio,
  Cpu,
  Waypoints,
  Headphones,
  ScanLine,
  Sparkles,
  type LucideIcon,
} from "lucide-react"
import { features } from "@/data"
import { Reveal } from "@/components/Reveal"

const icons: Record<string, LucideIcon> = {
  Radio,
  Cpu,
  Waypoints,
  Headphones,
  ScanLine,
  Sparkles,
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-[rgba(138,77,255,0.25)] py-24 md:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-hud text-xs uppercase tracking-[0.35em] text-[#ff2e97]">
              ▚ THE EXPERIENCE
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight md:text-6xl">
              A museum that <span className="neon-cyan">runs at 60fps</span>
            </h2>
            <p className="mt-4 font-body text-base text-[#9b93cf]">
              Six systems keep the past alive — every one tuned to the same
              neon frequency.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden border border-[rgba(138,77,255,0.3)] bg-[rgba(138,77,255,0.22)] sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = icons[f.icon] ?? Sparkles
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.08}>
                <div className="group relative h-full bg-[rgba(7,4,23,0.92)] p-7 transition-colors hover:bg-[rgba(12,7,38,0.92)]">
                  <div className="absolute inset-x-0 top-0 h-px scale-x-0 bg-[#19e3ff] shadow-[0_0_14px_#19e3ff] transition-transform duration-300 group-hover:scale-x-100" />
                  <span className="grid size-12 place-items-center border border-[rgba(25,227,255,0.4)] bg-[rgba(25,227,255,0.08)] text-[#19e3ff] shadow-[0_0_16px_rgba(25,227,255,0.25)] transition-all group-hover:border-[#ff2e97] group-hover:text-[#ff2e97] group-hover:shadow-[0_0_18px_rgba(255,46,151,0.4)]">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-wide text-[#eae6ff]">
                    {f.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-[#9b93cf]">
                    {f.body}
                  </p>
                  <span className="mt-5 block font-hud text-[10px] uppercase tracking-[0.2em] text-[#5d567f]">
                    SYS · 0{i + 1}
                  </span>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
