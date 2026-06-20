import { STACK } from "@/data"

/** Infinite brutalist marquee of the stack you learn. */
export function StackStrip() {
  const items = [...STACK, ...STACK]
  return (
    <div className="border-y-[3px] border-ink bg-ink py-3 text-paper">
      <div className="flex w-max nb-marquee gap-8 whitespace-nowrap">
        {items.map((s, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-display text-lg font-black uppercase tracking-tight"
          >
            {s}
            <span className="text-lime">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}
