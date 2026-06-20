import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { SectionLabel } from "@/components/SectionLabel"
import { SWATCHES } from "@/data"

export function Colors() {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex)
    } catch {
      /* clipboard may be unavailable; still flash feedback */
    }
    setCopied(hex)
    window.setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1200)
  }

  return (
    <section id="colors" className="border-b-[4px] border-ink bg-paper py-20">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <SectionLabel chip="01 · Palette">colors</SectionLabel>
        <p className="mb-10 max-w-xl text-lg font-semibold text-muted-foreground">
          A clashing 80s palette grafted onto the Duolingo system tokens. Click any
          swatch to copy its hex.
        </p>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {SWATCHES.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => copy(s.hex)}
              className={`m-card m-press group cursor-pointer p-0 text-left ${
                i % 3 === 0 ? "tilt-l" : i % 3 === 1 ? "" : "tilt-r"
              }`}
            >
              <div
                className="flex aspect-[5/3] items-end justify-end border-b-[3px] border-ink p-2"
                style={{ background: s.hex, color: s.text }}
              >
                <span className="inline-flex items-center gap-1 border-[2px] border-ink bg-white/90 px-2 py-0.5 text-[10px] font-extrabold uppercase text-ink opacity-0 transition-opacity group-hover:opacity-100">
                  {copied === s.hex ? (
                    <>
                      <Check className="size-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" /> Copy
                    </>
                  )}
                </span>
              </div>
              <div className="bg-white px-3 py-3">
                <div className="text-sm font-extrabold text-ink">{s.name}</div>
                <div className="font-mono text-xs font-bold text-muted-foreground">
                  {s.hex}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
