import { ArrowRight } from "lucide-react"
import { SCENT_PRODUCT, WILD_PRODUCT } from "@/data"
import { SectionVideo } from "./SectionVideo"
import { Reveal } from "./Reveal"
import { Daisy } from "./Daisy"
import { cn } from "@/lib/utils"

type Product = typeof SCENT_PRODUCT

function ScentBlock({
  product,
  video,
  reverse,
  index,
}: {
  product: Product
  video: string
  reverse?: boolean
  index: number
}) {
  return (
    <div
      className={cn(
        "grid items-center gap-8 lg:gap-14 lg:grid-cols-2",
        reverse && "lg:[&>*:first-child]:order-2"
      )}
    >
      {/* media side — organic-cornered video with product overlay */}
      <Reveal y={36} delay={index * 80}>
        <div className="relative">
          <div className="overflow-hidden rounded-[2.5rem] border border-forest/15 leaf-shadow">
            <SectionVideo
              src={video}
              className="aspect-[4/5] w-full sm:aspect-[5/4]"
              overlayClassName="bg-gradient-to-t from-forest-deep/45 to-transparent"
            />
          </div>
          {/* product image floating on a petal blob */}
          <div className="absolute -bottom-8 left-1/2 w-40 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0">
            <div className="blob anim-morph absolute inset-0 -z-10 scale-110 bg-petal/90 soft-shadow" />
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="anim-breathe mx-auto h-44 w-auto object-contain drop-shadow-[0_16px_28px_rgba(31,61,38,0.3)]"
            />
          </div>
        </div>
      </Reveal>

      {/* copy side */}
      <Reveal delay={index * 80 + 120}>
        <div className={cn(reverse && "lg:pl-6")}>
          <div className="flex items-center gap-2">
            <Daisy className="h-8 w-8" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-moss">
              {product.size}
            </span>
          </div>
          <h3 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium text-forest-deep">
            {product.name}
          </h3>
          <p className="mt-4 max-w-md text-lg text-bark/70">{product.blurb}</p>

          {/* scent notes — stacked organic chips */}
          <div className="mt-7 space-y-3">
            {product.notes.map((n) => (
              <div
                key={n.label}
                className="flex items-center justify-between gap-4 rounded-[1.25rem] border border-forest/12 bg-petal px-5 py-3.5 soft-shadow"
              >
                <span className="text-sm italic text-moss">{n.label}</span>
                <span className="text-right font-display text-sm font-semibold tracking-wide text-forest-deep">
                  {n.ingredient}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#order"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector("#order")?.scrollIntoView({ behavior: "smooth" })
            }}
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-base font-semibold text-petal shadow-leaf transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            Add {product.name}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </Reveal>
    </div>
  )
}

export function Scents() {
  return (
    <section id="scents" className="relative bg-cream-deep/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-moss">
            The collection
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-forest-deep">
            Three moods, grown from one wild bloom.
          </h2>
          <p className="mt-5 text-lg text-bark/70">
            Each fragrance is a different daisy field, caught at a different
            hour. Find the one that smells like you.
          </p>
        </Reveal>

        <div className="mt-20 space-y-28">
          <ScentBlock product={SCENT_PRODUCT} video="/scent.mp4" index={0} />
          <ScentBlock product={WILD_PRODUCT} video="/wild.mp4" reverse index={1} />
        </div>
      </div>
    </section>
  )
}
