import { motion } from "motion/react"
import { ArrowRight, TrendingUp, Play } from "lucide-react"
import {
  DeepShadowIcon,
  DeepShadowButton,
  DeepShadowAvatar,
} from "@/components/SoftPrimitives"
import { ClientCard } from "@/components/ClientCard"
import { AVATARS, CLIENT_CALLS } from "@/data"

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-20 pt-32 sm:pt-36"
    >
      {/* soft ambient blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#F25C40] opacity-[0.08] blur-[90px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-48 h-80 w-80 rounded-full bg-[#4f8ff0] opacity-[0.1] blur-[100px]"
      />

      <div className="mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Left — value prop */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#CDEBD6] bg-white/60 px-3.5 py-1.5"
          >
            <span className="anim-pulse-dot h-2 w-2 rounded-full bg-[#2FAE6B] shadow-[0_0_8px_rgba(47,174,107,0.7)]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1f8f54]">
              Booking for summer
            </span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-6 text-balance text-5xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#202020] sm:text-6xl lg:text-[4.2rem]"
          >
            Expanding{" "}
            <DeepShadowIcon
              Icon={TrendingUp}
              className="mx-1 -rotate-6 align-middle"
              iconClassName="h-8 w-8 sm:h-10 sm:w-10"
            />{" "}
            reach
            <br />
            with every lead
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-[#5b6473]"
          >
            Automating lead systems and funnels, so every enquiry turns into a
            booked consultation — confirmed, reminded, and on your calendar
            without you lifting a finger.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <DeepShadowButton onClick={() => go("#start")}>
              Book a demo
              <ArrowRight className="h-4 w-4" />
            </DeepShadowButton>
            <button
              onClick={() => go("#how")}
              className="soft-raised-sm group flex cursor-pointer items-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold text-[#2a2f3a] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#202020] text-white transition-transform duration-300 group-hover:scale-110">
                <Play className="h-3 w-3 fill-current" />
              </span>
              See how it works
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {AVATARS.map((a, i) => (
                <DeepShadowAvatar
                  key={a}
                  src={a}
                  size="sm"
                  hasGlow={i === 0}
                  alt="Happy customer"
                />
              ))}
            </div>
            <div className="text-sm leading-tight">
              <p className="font-bold text-[#202020]">12,400+ businesses</p>
              <p className="text-[#8b94a3]">filling calendars on autopilot</p>
            </div>
          </motion.div>
        </div>

        {/* Right — floating soft calendar cards */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="soft-float relative mx-auto w-full max-w-md rounded-[28px] p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8b94a3]">
                  This week
                </p>
                <p className="text-lg font-extrabold tracking-tight text-[#202020]">
                  Upcoming calls
                </p>
              </div>
              <span className="soft-pressed rounded-full px-3 py-1.5 text-xs font-bold text-[#D6452C]">
                7 booked
              </span>
            </div>

            <div className="anim-float grid grid-cols-2 gap-4">
              {CLIENT_CALLS.slice(0, 4).map((call, i) => (
                <ClientCard key={call.id} index={i} call={call} />
              ))}
            </div>
          </motion.div>

          {/* floating mini stat chip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="soft-raised absolute -bottom-5 -left-2 hidden rounded-2xl px-4 py-3 sm:flex sm:items-center sm:gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2FAE6B]/15 text-[#1f8f54]">
              <TrendingUp className="h-4 w-4" />
            </span>
            <div className="text-left leading-tight">
              <p className="text-sm font-extrabold text-[#202020]">+38%</p>
              <p className="text-[11px] text-[#8b94a3]">show-up rate</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
