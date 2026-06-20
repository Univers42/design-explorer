import { useState } from "react"
import { motion } from "motion/react"
import {
  ChevronDown,
  ChevronRight,
  TrendingDown,
  TrendingUp,
  Activity,
} from "lucide-react"
import { HeroVideoBg } from "./HeroVideoBg"

/* ---------- Dashboard preview cards (Feature-Rich Showcase: dense, visual
   feature demonstration embedded right in the hero) ---------- */

function Gauge({ value }: { value: number }) {
  // semicircle gauge, value 0-100
  const r = 52
  const c = Math.PI * r // half-circumference
  const dash = (value / 100) * c
  return (
    <div className="relative mx-auto w-full max-w-[180px]">
      <svg viewBox="0 0 120 66" className="w-full">
        <path
          d="M8 60 A52 52 0 0 1 112 60"
          fill="none"
          stroke="#eee"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M8 60 A52 52 0 0 1 112 60"
          fill="none"
          stroke="#ef4d23"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex justify-center">
        <span className="text-[18px] font-semibold text-neutral-900">
          {value}%
        </span>
      </div>
    </div>
  )
}

function ClicksCard() {
  const [tab, setTab] = useState<"Impressions" | "Clicks">("Impressions")
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-medium text-[#ef4d23]">Clicks</span>
        <span className="text-neutral-500">This Month</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-[28px] font-semibold leading-none text-neutral-900">
          6,896
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-600">
          <TrendingDown className="h-3 w-3" />
          -3,382 (33%)
        </span>
      </div>
      <p className="mt-1 text-[11px] text-neutral-500">Compared to yesterday</p>

      <p className="mt-4 text-center text-[12px] font-medium text-neutral-600">
        Month Target achieved
      </p>
      <Gauge value={92} />
      <div className="mt-1 flex items-center justify-between px-2 text-[11px] text-neutral-400">
        <span>389K</span>
        <span>425K</span>
      </div>

      <div className="mt-4 flex rounded-full bg-neutral-100 p-1">
        {(["Impressions", "Clicks"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={
              "flex-1 cursor-pointer rounded-full py-1.5 text-[12px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 " +
              (tab === t
                ? "bg-white text-neutral-900 shadow"
                : "text-neutral-500 hover:text-neutral-700")
            }
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}

function Dropdown({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-[12px] text-neutral-700">{label}</label>
      <button className="mt-1 flex w-full cursor-pointer items-center justify-between rounded-lg border border-neutral-200 px-3 py-2 text-[13px] text-neutral-800 transition-colors hover:border-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40">
        {value}
        <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
      </button>
    </div>
  )
}

function HashInput({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-[12px] text-neutral-700">{label}</label>
      <div className="mt-1 flex items-center rounded-lg border border-neutral-200 px-3 py-2 transition-colors focus-within:ring-2 focus-within:ring-[#ef4d23]/40">
        <span className="text-[13px] text-neutral-400">#</span>
        <input
          defaultValue={value}
          className="w-full bg-transparent pl-2 text-[13px] text-neutral-800 outline-none"
        />
      </div>
    </div>
  )
}

function FormCard() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm">
      <Dropdown label="Show figures for" value="This month" />
      <Dropdown label="Compare period by" value="Month-to-date (MTD)" />
      <HashInput label="Set targets (This month)" value="10" />
      <HashInput label="Set targets (Last month)" value="8" />
    </div>
  )
}

function CoverageCard() {
  const bars = [38, 54, 42, 66, 58, 80, 72]
  return (
    <div className="flex flex-col rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-medium text-neutral-900">Coverage</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-600">
          <TrendingUp className="h-3 w-3" />
          +18%
        </span>
      </div>
      <span className="mt-2 text-[28px] font-semibold leading-none text-neutral-900">
        1,204
      </span>
      <p className="mt-1 text-[11px] text-neutral-500">Placements this quarter</p>

      <div className="mt-4 flex h-20 items-end gap-1.5">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="flex-1 rounded-t-md bg-gradient-to-t from-[#ef4d23]/30 to-[#ef4d23]"
          />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl bg-neutral-50 px-3 py-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ef4d23]/10 text-[#ef4d23]">
          <Activity className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[12px] font-medium text-neutral-800">
            Share of voice
          </p>
          <p className="text-[11px] text-neutral-500">34% vs. category</p>
        </div>
      </div>
    </div>
  )
}

/* ---------- Hero ---------- */

export function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="w-full bg-[#ededed] p-3 sm:p-4">
      <div className="relative w-full overflow-hidden rounded-2xl bg-[#d9d9d9] sm:rounded-3xl">
        <HeroVideoBg />

        <div className="relative z-10">
          {/* spacer for the fixed pill nav */}
          <div className="h-20 sm:h-24" />

          {/* hero content */}
          <div className="flex flex-col items-center px-4 pb-8 pt-6 text-center sm:pb-12 sm:pt-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[13px] shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#ef4d23]" />
              Convix Software
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 }}
              className="mt-5 max-w-4xl text-neutral-900 sm:mt-6"
              style={{
                fontSize: "clamp(36px, 8vw, 72px)",
                lineHeight: 1.05,
                fontWeight: 500,
                letterSpacing: "-0.02em",
              }}
            >
              Shaping{" "}
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                  fontWeight: 400,
                }}
              >
                Agencies
              </span>
              <br />
              of tomorrow
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-4 px-2 text-neutral-700 sm:mt-6"
              style={{ fontSize: "clamp(13px, 3.5vw, 16px)" }}
            >
              The All-In-One Software Powering the Future of PR Agencies
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              onClick={() => scrollTo("#early-access")}
              className="group mt-6 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#0b0f1a] py-2 pl-6 pr-2 text-[14px] text-white transition-colors hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b0f1a]/40 focus-visible:ring-offset-2 sm:mt-8 sm:py-2.5 sm:pl-7"
            >
              Get Started
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5 sm:h-7 sm:w-7">
                <ChevronRight className="h-4 w-4" />
              </span>
            </motion.button>
          </div>

          {/* dashboard preview */}
          <div className="px-3 pb-8 sm:px-4 sm:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-[880px] rounded-3xl bg-[#f5f2ee] p-4 sm:p-6"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                <ClicksCard />
                <FormCard />
                <CoverageCard />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
