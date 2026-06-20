import { motion, type Variants } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { View } from "@/data"

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

// Per spec: hidden y:40 / visible y:0 with the slow luxe durations.
const line: Variants = {
  hidden: { opacity: 0, y: 40, transition: { duration: 0.48 } },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.96, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Hero({ navigate }: { navigate: (v: View) => void }) {
  return (
    <section className="relative flex min-h-dvh flex-col justify-between overflow-hidden">
      {/* Main heading — absolute top-left per spec */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="absolute left-[20px] top-[96px] md:left-[96px]"
      >
        <h1 className="text-[64px] font-normal leading-none drop-shadow-2xl md:text-[140px]">
          <motion.span variants={line} className="block">
            Master the
          </motion.span>
          <motion.span variants={line} className="block italic">
            Elements.
          </motion.span>
          <motion.span variants={line} className="block">
            Embrace the
          </motion.span>
          <motion.span variants={line} className="block text-gold italic">
            Ocean
          </motion.span>
        </h1>
      </motion.div>

      {/* Subtext + CTAs — anchored bottom-left */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mt-auto max-w-xl px-5 pb-12 md:px-[96px] md:pb-16"
      >
        <p className="max-w-md text-sm leading-relaxed tracking-wide text-foreground/75 md:text-base">
          Join an exclusive community of sailors. Whether you crave the thrill of
          the open sea or the serenity of a sunset cruise, your next great
          adventure starts here.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button
            onClick={() => navigate("fleet")}
            className="h-12 cursor-pointer rounded-full px-8 text-sm tracking-[0.18em]"
          >
            Explore the Fleet
            <ArrowRight />
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("membership")}
            className="h-12 cursor-pointer rounded-full border-foreground/30 bg-transparent px-8 text-sm tracking-[0.18em] hover:bg-foreground/10 hover:text-foreground"
          >
            Become a Member
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
