import { cn } from "@/lib/utils"

/**
 * Animated background "video" for the hero.
 *
 * The design spec asks for a looping background video with a fade in/out feel,
 * but no stable, reachable video source was provided (the candidate sample
 * returned 403). Per the project VIDEO rules we never ship a broken player —
 * so this renders a self-contained animated mesh-gradient (aurora) background
 * that gives the same cinematic, breathing motion with zero network risk.
 */
export function VideoBg({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-background" />
      <div className="g-aurora g-aurora-1 absolute" />
      <div className="g-aurora g-aurora-2 absolute" />
      <div className="g-aurora g-aurora-3 absolute" />

      {/* subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent 75%)",
        }}
      />

      {/* bottom fade into the page */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-background" />
    </div>
  )
}
