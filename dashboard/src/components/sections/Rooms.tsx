import { useState } from "react"
import { Users, ArrowUpRight, LayoutGrid, List } from "lucide-react"
import { motion } from "motion/react"
import { rooms } from "@/data"
import { cn } from "@/lib/utils"

type View = "grid" | "list"

export default function Rooms() {
  const [view, setView] = useState<View>("grid")

  return (
    <section id="rooms" className="snap-start scroll-mt-24 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label text-sm text-purple">Live now</span>
            <h2 className="display mt-2 text-[clamp(2rem,5vw,3.5rem)] uppercase">
              The rooms
            </h2>
          </div>

          {/* view switcher */}
          <div className="block block-sm flex items-center gap-1 bg-paper p-1.5">
            <button
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 font-display text-sm font-bold uppercase tracking-wide transition-colors",
                view === "grid" ? "border-[3px] border-ink bg-neon" : "hover:bg-ink/5"
              )}
            >
              <LayoutGrid className="size-4" strokeWidth={3} /> Grid
            </button>
            <button
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 font-display text-sm font-bold uppercase tracking-wide transition-colors",
                view === "list" ? "border-[3px] border-ink bg-cyan" : "hover:bg-ink/5"
              )}
            >
              <List className="size-4" strokeWidth={3} /> List
            </button>
          </div>
        </div>

        <div
          className={cn(
            view === "grid"
              ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              : "flex flex-col gap-4"
          )}
        >
          {rooms.map((room, i) => (
            <motion.article
              key={room.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className={cn(
                "block block-hover group bg-paper",
                view === "grid" ? "p-5" : "flex items-center gap-5 p-4"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-between",
                  view === "list" && "shrink-0"
                )}
              >
                <span
                  className={cn(
                    "rounded-full border-[3px] border-ink px-3 py-1 font-display text-xs font-bold uppercase tracking-wide",
                    room.color
                  )}
                >
                  {room.status}
                </span>
                {view === "grid" && (
                  <span className="rounded-lg border-2 border-ink bg-paper px-2 py-1 text-[10px] font-bold uppercase tracking-wide">
                    {room.tag}
                  </span>
                )}
              </div>

              <div className={cn(view === "list" && "flex-1")}>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight md:text-2xl">
                  {room.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink/70">{room.topic}</p>
              </div>

              <div
                className={cn(
                  "flex items-center justify-between",
                  view === "grid" ? "mt-5" : "shrink-0 gap-5"
                )}
              >
                <span className="flex items-center gap-1.5 font-display text-sm font-bold">
                  <Users className="size-4" strokeWidth={3} />
                  {room.people.toLocaleString()}
                </span>
                <span className="flex size-10 items-center justify-center rounded-full border-[3px] border-ink bg-sun transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-5 text-ink" strokeWidth={3} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
