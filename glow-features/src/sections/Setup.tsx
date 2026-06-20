import { chapters } from "@/data"
import { Reveal } from "@/components/Reveal"
import { GlowCard } from "@/components/GlowCard"

export function Setup() {
  return (
    <section
      id="setup"
      className="relative scroll-mt-24 px-5 py-24 md:py-32"
    >
      {/* Soft stage light */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-[60%] max-w-3xl -translate-y-1/2 opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(245,168,106,0.45), transparent 70%)",
        }}
        aria-hidden
      />
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="font-chapter mb-4 text-[11px] text-primary">
            The Whole Picture
          </p>
          <h2 className="font-story text-balance text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl">
            The complete setup, in one frame
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground">
            Three chapters, side by side. This is the desk where the story
            lives — silent power, deliberate craft, and a spark of motion.
          </p>
        </Reveal>

        <div className="grid w-full max-w-[936px] mx-auto grid-cols-1 gap-10 md:grid-cols-3 md:gap-3 lg:gap-3">
          {chapters.map((c, i) => (
            <GlowCard
              key={c.id}
              title={c.title}
              description={c.card}
              icon={c.icon}
              gradient={c.gradient}
              index={c.index}
              delay={0.1 * (i + 1)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
