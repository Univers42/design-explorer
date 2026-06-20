import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  /** Number of bars to render. */
  bars?: number
  /** When true, bars animate (listening). When false, flat idle line. */
  active?: boolean
  /** Bar color: listening blue, voice purple or speaking green. */
  tone?: "listening" | "voice" | "speaking"
  className?: string
  /** Max bar height in px. */
  height?: number
}

const toneClass: Record<NonNullable<Props["tone"]>, string> = {
  listening: "bg-listening",
  voice: "bg-voice",
  speaking: "bg-speaking",
}

/**
 * Voice waveform visualization — the signature element of the
 * Voice-First Multimodal style. Bars rise and fall in a smooth,
 * organic rhythm while listening; flatten to a calm baseline at rest.
 * Respects prefers-reduced-motion (renders a static crest).
 */
export function Waveform({
  bars = 28,
  active = true,
  tone = "listening",
  className,
  height = 60,
}: Props) {
  const [levels, setLevels] = useState<number[]>(() =>
    Array.from({ length: bars }, (_, i) => 0.2 + 0.5 * Math.abs(Math.sin(i)))
  )
  const raf = useRef<number>(0)

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (!active || reduce) {
      setLevels(
        Array.from({ length: bars }, (_, i) =>
          active ? 0.35 + 0.4 * Math.abs(Math.sin(i * 0.6)) : 0.12
        )
      )
      return
    }
    let t = 0
    const tick = () => {
      t += 0.09
      setLevels(
        Array.from({ length: bars }, (_, i) => {
          const a = Math.sin(t + i * 0.5)
          const b = Math.sin(t * 0.6 + i * 0.9)
          const v = (a * 0.6 + b * 0.4 + 1) / 2 // 0..1
          return 0.16 + v * 0.84
        })
      )
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [active, bars])

  return (
    <div
      role="img"
      aria-label={active ? "Live voice waveform" : "Idle voice waveform"}
      className={cn("flex items-center justify-center gap-[3px]", className)}
      style={{ height }}
    >
      {levels.map((l, i) => (
        <span
          key={i}
          className={cn(
            "w-[3px] rounded-full transition-[height] duration-150 ease-out md:w-1",
            toneClass[tone]
          )}
          style={{ height: `${Math.max(4, l * height)}px`, opacity: 0.55 + l * 0.45 }}
        />
      ))}
    </div>
  )
}
