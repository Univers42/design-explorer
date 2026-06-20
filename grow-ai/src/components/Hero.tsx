import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoBg } from "@/components/VideoBg"

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-background pb-10 pt-16 md:pt-24"
    >
      <VideoBg />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass mb-8 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-foreground/80"
        >
          Now in general availability — AI agents for hiring
        </motion.span>

        {/* Giant headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-display hero-gradient-text font-normal leading-[1.02] tracking-[-0.024em]"
          style={{ fontSize: "clamp(5rem, 22vw, 230px)" }}
        >
          Grow
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-md text-center text-lg leading-8 text-hero-sub"
        >
          The most powerful AI ever deployed
          <br />
          in talent acquisition
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-[66px] mt-8 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button
            asChild
            variant="heroSecondary"
            className="px-[29px] py-[24px]"
          >
            <a href="#start">Schedule a Consult</a>
          </Button>
          <Button asChild variant="hero" className="px-[29px] py-[24px]">
            <a href="#how" className="group">
              See how it works
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
