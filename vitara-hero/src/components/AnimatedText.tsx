import { cn } from "@/lib/utils"

/**
 * AnimatedText (per spec): split text into words, each word fades up
 * (opacity 0→1, translateY 20px→0, 0.6s ease-out) with a staggered 0.1s delay
 * and fill mode forwards.
 */
export function AnimatedText({
  text,
  className,
  delayStart = 0,
  as: Tag = "span",
}: {
  text: string
  className?: string
  delayStart?: number
  as?: "span" | "h1" | "h2" | "h3" | "p"
}) {
  const words = text.split(" ")
  return (
    <Tag className={cn("inline", className)}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block animate-fadeUp opacity-0 will-change-transform"
          style={{ animationDelay: `${delayStart + i * 0.1}s` }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  )
}
