import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  text: string
  className?: string
  delay?: number
  charDelay?: number
  style?: React.CSSProperties
}

/**
 * Splits text into characters; each <span> reveals with a per-char delay,
 * sliding in from the left. Multi-line via "\n". Preserves spaces.
 */
export default function AnimatedHeading({
  text,
  className,
  delay = 200,
  charDelay = 30,
  style,
}: Props) {
  const [on, setOn] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setOn(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  const lines = text.split("\n")

  return (
    <h1 className={cn(className)} style={style}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="flex flex-wrap justify-center">
          {line.split("").map((char, charIndex) => {
            const d = lineIndex * line.length * charDelay + charIndex * charDelay
            return (
              <span
                key={charIndex}
                className="inline-block transition-all duration-500 ease-out will-change-transform"
                style={{
                  opacity: on ? 1 : 0,
                  transform: on ? "translateX(0)" : "translateX(-18px)",
                  transitionDelay: `${d}ms`,
                }}
              >
                {char === " " ? " " : char}
              </span>
            )
          })}
        </div>
      ))}
    </h1>
  )
}
