import { motion } from "motion/react"
import { AvatarWithShadow } from "@/components/SoftPrimitives"
import type { ClientCall } from "@/data"
import { cn } from "@/lib/utils"

export function ClientCard({
  index,
  call,
}: {
  index: number
  call: ClientCall
}) {
  const tilt = index % 2 === 0 ? "rotate-3" : "-rotate-3"

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 24 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ scale: 1.04, rotate: 0, y: -6 }}
      className={cn(
        "w-full max-w-[240px] rounded-2xl bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.04]",
        tilt,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold tracking-tight text-[#202020]">
          {call.day}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          {call.date}
        </span>
      </div>

      <div className="mt-3 space-y-3">
        {call.items.map((item, i) => (
          <div
            key={item.name + i}
            className={cn(
              "flex items-center gap-3 pb-3",
              i < call.items.length - 1 &&
                "border-b border-dotted border-neutral-300",
            )}
          >
            <AvatarWithShadow src={item.avatar} alt={item.name} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#202020]">
                {item.name}
              </p>
              <p className="truncate text-xs text-neutral-500">{item.time}</p>
            </div>
            <span className="ml-auto rounded-full bg-[#F7F1EF] px-2 py-0.5 text-[10px] font-semibold text-[#D6452C]">
              {item.duration}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
