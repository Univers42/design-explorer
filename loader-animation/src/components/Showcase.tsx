import { useState, type ComponentType } from "react"
import { Check, Copy } from "lucide-react"
import { Reveal } from "./Reveal"
import {
  CogLoader,
  DialLoader,
  DotsLoader,
  OdometerLoader,
  RailLoader,
  SkeletonLoader,
} from "./MiniLoaders"

type Item = {
  name: string
  tag: string
  comp: ComponentType
  import: string
  dark?: boolean
}

const ITEMS: Item[] = [
  { name: "Brass Rail", tag: "Progress", comp: RailLoader, import: "<BrassRail />", dark: true },
  { name: "Workshop Cog", tag: "Spinner", comp: CogLoader, import: "<WorkshopCog />", dark: true },
  { name: "Stud Dots", tag: "Indeterminate", comp: DotsLoader, import: "<StudDots />", dark: true },
  { name: "Odometer", tag: "Counter", comp: OdometerLoader, import: "<Odometer />" },
  { name: "Parchment Skeleton", tag: "Skeleton", comp: SkeletonLoader, import: "<Skeleton />" },
  { name: "Compass Dial", tag: "Gauge", comp: DialLoader, import: "<CompassDial />", dark: true },
]

function LoaderCard({ item }: { item: Item }) {
  const [copied, setCopied] = useState(false)
  const Comp = item.comp

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`import { ${item.name.replace(/\s/g, "")} } from "loomkit"`)
    } catch {
      /* clipboard may be unavailable */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="leather grain raise stitch tactile flex flex-col rounded-tactile p-4">
      {/* Recessed display window */}
      <div
        className={`inset-well glass-screen relative h-44 overflow-hidden rounded-2xl ${
          item.dark ? "" : "parchment"
        }`}
        style={
          item.dark
            ? {
                background:
                  "radial-gradient(120% 100% at 50% 0%,#241a10 0%,#160e07 70%)",
              }
            : undefined
        }
      >
        <Comp />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <h3 className="emboss-brass font-serif text-xl italic text-brass-light">
            {item.name}
          </h3>
          <span className="text-[10px] uppercase tracking-[0.22em] text-parchment/55">
            {item.tag}
          </span>
        </div>
        <button
          onClick={copy}
          className="brass bevel-brass tactile flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-walnut engrave-light"
          aria-label={`Copy import for ${item.name}`}
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  )
}

export function Showcase() {
  return (
    <section id="showcase" className="px-3 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="brushed inset-well mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-leather-dark">
              The collection
            </span>
            <h2 className="emboss-brass font-serif text-4xl italic text-brass-light md:text-6xl">
              Six loaders, all hand-tooled
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-parchment/75">
              Each one is a real React component with weighty, material motion.
              Hover the cards to feel them lift. Tap copy to grab the import.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.06}>
              <LoaderCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
