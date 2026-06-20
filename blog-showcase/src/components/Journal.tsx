import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OrganicVideo } from "@/components/OrganicVideo"
import { FadeUp } from "@/components/FadeUp"
import { FEATURED, POSTS } from "@/data"

function CategoryBadge({
  label,
  color,
}: {
  label: string
  color: string
}) {
  return (
    <span
      className="inline-flex items-center rounded-pod px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white"
      style={{
        backgroundColor: color,
        boxShadow: `0 0 18px -4px ${color}`,
      }}
    >
      {label}
    </span>
  )
}

export function Journal() {
  return (
    <section id="journal" className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        {/* header row */}
        <FadeUp>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center rounded-pod bg-membrane/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-spore">
                Blog
              </span>
              <h2 className="mt-4 font-display text-4xl font-medium leading-[1.02] tracking-[-0.025em] text-sap md:text-6xl">
                The living <span className="bio-gradient-text">journal</span>
              </h2>
            </div>
            <div className="flex max-w-[480px] flex-col items-start gap-5 md:flex-row md:items-center">
              <p className="text-base font-medium leading-relaxed text-fern/90">
                Thoughts, insights, and stories from my photography journey. Take
                a peek into my creative process and recent projects.
              </p>
              <a href="#newsletter" className="shrink-0">
                <Button className="gap-1.5">
                  View all posts <ArrowUpRight className="size-4" />
                </Button>
              </a>
            </div>
          </div>
        </FadeUp>

        {/* featured post */}
        <FadeUp delay={0.05} className="mt-12">
          <article className="cell-surface grid overflow-hidden rounded-pod md:min-h-[520px] md:grid-cols-2">
            <OrganicVideo
              src={FEATURED.video}
              rounded="rounded-none"
              className="min-h-[280px] md:min-h-full"
              fallbackHue="from-petal/30 via-bloom/20 to-biolum/25"
            />
            <div className="flex flex-col p-8 md:p-[60px]">
              <CategoryBadge label={FEATURED.badge} color="#0b0b0b" />
              <h3 className="mt-6 font-display text-3xl font-medium leading-[1.05] tracking-[-0.02em] text-sap md:text-[44px]">
                {FEATURED.title}
              </h3>
              <p className="mt-5 max-w-prose text-[17px] leading-relaxed text-fern">
                {FEATURED.description}
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-10">
                <span className="text-sm font-medium text-lichen">
                  {FEATURED.author}
                </span>
                <CategoryBadge
                  label={FEATURED.category}
                  color={FEATURED.categoryColor}
                />
              </div>
            </div>
          </article>
        </FadeUp>

        {/* 3 standard cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post, i) => (
            <FadeUp key={post.id} delay={0.05 * (i + 1)}>
              <article className="group flex h-full flex-col">
                <OrganicVideo
                  src={post.video}
                  className="aspect-[16/10] w-full"
                  fallbackHue={
                    [
                      "from-chloro/30 via-biolum/20 to-spore/20",
                      "from-pollen/30 via-petal/20 to-bloom/20",
                      "from-biolum/30 via-bloom/20 to-chloro/20",
                    ][i % 3]
                  }
                />
                <div className="mt-4 flex items-start justify-between gap-3">
                  <h4 className="font-display text-[17px] font-semibold leading-snug text-sap transition-colors group-hover:text-spore">
                    {post.title}
                  </h4>
                  <div className="mt-0.5 shrink-0">
                    <CategoryBadge
                      label={post.category}
                      color={post.categoryColor}
                    />
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
