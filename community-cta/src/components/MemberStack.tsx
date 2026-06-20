import { AVATARS, AVATAR_FALLBACKS } from "@/data"
import { cn } from "@/lib/utils"

export function MemberStack({
  tone = "dark",
  count = "5,000+ happy members",
}: {
  tone?: "dark" | "light"
  count?: string
}) {
  const dark = tone === "dark"
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-3">
        {AVATARS.map((src, i) => (
          <span
            key={i}
            className={cn(
              "size-10 overflow-hidden rounded-full ring-2",
              dark ? "ring-ink/80" : "ring-white"
            )}
            style={{ background: AVATAR_FALLBACKS[i] }}
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="size-full object-cover"
              onError={(e) => {
                ;(e.currentTarget as HTMLImageElement).style.display = "none"
              }}
            />
          </span>
        ))}
      </div>
      <p className={cn("text-sm font-medium", dark ? "text-white/80" : "text-muted-foreground")}>
        {count}
      </p>
    </div>
  )
}
