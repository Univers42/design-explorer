import { useEffect, useState } from "react"
import { ChevronDown, Share2, Check } from "lucide-react"

/** Fixed scroll indicator (bottom center) + share button (bottom right). */
export function FixedUI() {
  const [atTop, setAtTop] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 120)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: "COGNITRA", url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      }
    } catch {
      /* user dismissed */
    }
  }

  const next = () =>
    window.scrollTo({ top: window.innerHeight * 0.92, behavior: "smooth" })

  return (
    <>
      {/* scroll indicator */}
      <button
        onClick={next}
        aria-label="Scroll down"
        className={`fixed bottom-6 left-1/2 z-40 -translate-x-1/2 cursor-pointer rounded-full border border-[--color-line-strong] bg-[--color-bg]/70 p-2.5 text-[--color-muted] backdrop-blur transition-all duration-500 hover:text-[--color-ink] ${
          atTop ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ChevronDown className="size-5 animate-bounce" />
      </button>

      {/* share button */}
      <button
        onClick={share}
        aria-label="Share this site"
        className="fixed bottom-6 right-6 z-40 flex cursor-pointer items-center gap-2 rounded-full border border-[--color-line-strong] bg-[--color-bg]/70 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[--color-muted] backdrop-blur transition-colors hover:text-[--color-ink]"
      >
        {copied ? <Check className="size-4 text-[--color-ok]" /> : <Share2 className="size-4" />}
        {copied ? "Copied" : "Share"}
      </button>
    </>
  )
}
