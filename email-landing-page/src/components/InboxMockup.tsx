import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { Search, Inbox as InboxIcon, Star, Send, Archive, Sparkles } from "lucide-react"
import { inbox } from "@/data"
import { cn } from "@/lib/utils"

const tagColor: Record<string, string> = {
  Priority: "text-gold border-gold/40 bg-gold/10",
  AI: "text-emerald border-emerald/40 bg-emerald/10",
  Work: "text-silver-2 border-silver/30 bg-white/5",
  Personal: "text-amber border-amber/40 bg-amber/10",
}

/**
 * Hyperreal macOS-window inbox, modeled in true 3D. Tracks the pointer and
 * tilts on the X/Y axes with spring physics; child layers sit at different
 * translateZ depths for genuine parallax. The showpiece of the hero.
 */
export function InboxMockup() {
  const wrap = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 })

  const onMove = (e: React.MouseEvent) => {
    const el = wrap.current
    if (!el) return
    const r = el.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div ref={wrap} onMouseMove={onMove} onMouseLeave={onLeave} className="scene w-full">
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="anim-float relative mx-auto w-full max-w-xl"
      >
        {/* glow plate beneath the window */}
        <div
          className="absolute -inset-6 -z-10 rounded-[2rem] blur-3xl"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 30%, rgba(255,215,0,0.18), transparent 70%), radial-gradient(60% 60% at 50% 80%, rgba(0,31,63,0.5), transparent 70%)",
            transform: "translateZ(-60px)",
          }}
        />

        <div className="surface-metal shadow-extrude grain relative overflow-hidden rounded-[1.4rem]">
          {/* macOS-style title bar */}
          <div
            className="bezel-top flex items-center gap-2 border-b border-silver/10 bg-gradient-to-b from-[#16223a] to-[#0c1426] px-4 py-3"
            style={{ transform: "translateZ(40px)" }}
          >
            <span className="size-3 rounded-full bg-[#ff5f57] shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]" />
            <span className="size-3 rounded-full bg-[#febc2e] shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]" />
            <span className="size-3 rounded-full bg-[#28c840] shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]" />
            <div className="mx-auto flex items-center gap-2 rounded-lg border border-white/5 bg-black/30 px-3 py-1 shadow-press">
              <Search className="size-3.5 text-silver/50" />
              <span className="text-xs text-silver/50">Ask Aura anything…</span>
            </div>
            <Sparkles className="size-4 text-gold" />
          </div>

          <div className="grid grid-cols-[auto_1fr]">
            {/* rail */}
            <div
              className="flex flex-col items-center gap-3 border-r border-silver/10 bg-black/20 px-3 py-5"
              style={{ transform: "translateZ(24px)" }}
            >
              {[InboxIcon, Star, Send, Archive].map((Icon, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex size-9 items-center justify-center rounded-xl transition",
                    i === 0
                      ? "bevel-gold shadow-gold text-[#241a02]"
                      : "surface-glass text-silver/60"
                  )}
                >
                  <Icon className="size-4" />
                </div>
              ))}
            </div>

            {/* messages */}
            <div className="flex flex-col gap-2.5 p-4" style={{ transform: "translateZ(30px)" }}>
              {inbox.map((m, i) => (
                <motion.div
                  key={m.subject}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "surface-glass shadow-press group flex cursor-pointer items-start gap-3 rounded-xl p-3 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110",
                    m.unread && "border-l-2 border-l-gold"
                  )}
                  style={{ transform: `translateZ(${10 + i * 6}px)` }}
                >
                  <div
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold shadow-press",
                      m.tag === "AI"
                        ? "bevel-gold text-[#241a02]"
                        : "surface-metal text-silver-2"
                    )}
                  >
                    {m.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn("truncate text-sm", m.unread ? "font-bold text-white" : "font-medium text-silver-2")}>
                        {m.sender}
                      </span>
                      <span className="shrink-0 text-[11px] text-silver/40">{m.time}</span>
                    </div>
                    <div className="truncate text-sm font-medium text-silver-2/90">{m.subject}</div>
                    <div className="truncate text-xs text-silver/50">{m.preview}</div>
                    <span
                      className={cn(
                        "mt-1.5 inline-block rounded-md border px-1.5 py-0.5 text-[10px] font-semibold",
                        tagColor[m.tag]
                      )}
                    >
                      {m.tag}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* AI compose dock */}
          <div
            className="bezel-top flex items-center gap-3 border-t border-silver/10 bg-gradient-to-t from-[#0c1426] to-transparent px-4 py-3"
            style={{ transform: "translateZ(46px)" }}
          >
            <div className="flex items-center gap-2 rounded-lg border border-emerald/30 bg-emerald/10 px-2.5 py-1.5">
              <Sparkles className="size-3.5 text-emerald" />
              <span className="text-xs font-semibold text-emerald">Drafting reply…</span>
            </div>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/40 shadow-press">
              <motion.div
                className="h-full rounded-full bevel-gold"
                initial={{ width: "10%" }}
                whileInView={{ width: "82%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: "easeOut", delay: 0.6 }}
              />
            </div>
          </div>
        </div>

        {/* floating depth chip */}
        <motion.div
          className="surface-glass shadow-float absolute -right-5 top-1/3 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:flex"
          style={{ transform: "translateZ(90px)" }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="size-2.5 rounded-full bg-emerald shadow-[0_0_10px_rgba(47,208,131,0.8)]" />
          <span className="text-xs font-semibold text-silver-2">Inbox Zero · 0 left</span>
        </motion.div>
      </motion.div>
    </div>
  )
}
