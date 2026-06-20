import { useEffect, useRef, useState } from "react"
import { MARQUEE_TOP, MARQUEE_BOTTOM } from "@/data"

/** Two rows of preview frames that drift on scroll (per spec), opposite directions. */
export function Marquee() {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      // progress of the section through the viewport
      const p = 1 - (rect.top + rect.height) / (window.innerHeight + rect.height)
      setOffset(p * 320)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-stage pb-10 pt-24 sm:pt-32 md:pt-40"
      aria-label="Selected work preview reel"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-stage to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-stage to-transparent" />

      <Row images={MARQUEE_TOP} translate={-offset} />
      <div className="h-5" />
      <Row images={MARQUEE_BOTTOM} translate={offset} reverse />
    </section>
  )
}

function Row({
  images,
  translate,
  reverse,
}: {
  images: string[]
  translate: number
  reverse?: boolean
}) {
  const doubled = [...images, ...images]
  return (
    <div className="overflow-hidden">
      <div
        className="flex gap-5 will-change-transform"
        style={{
          transform: `translateX(${reverse ? translate - 200 : translate}px)`,
          transition: "transform 0.1s linear",
        }}
      >
        {doubled.map((src, i) => (
          <figure
            key={i}
            className="panel-edge relative h-40 w-64 shrink-0 overflow-hidden rounded-2xl bg-panel sm:h-48 sm:w-80"
          >
            <img
              src={src}
              alt="Animated 3D project preview"
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition-opacity duration-300 hover:opacity-100"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
          </figure>
        ))}
      </div>
    </div>
  )
}
