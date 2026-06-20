import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Tab = "CLI" | "API" | "Console"
const tabs: Tab[] = ["CLI", "API", "Console"]

/** Typewriter that types `text` one char every 42ms once mounted/active. */
function Typed({ text, active }: { text: string; active: boolean }) {
  const [shown, setShown] = useState("")
  useEffect(() => {
    if (!active) {
      setShown(text)
      return
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setShown(text)
      return
    }
    setShown("")
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setShown(text.slice(0, i))
      if (i >= text.length) window.clearInterval(id)
    }, 42)
    return () => window.clearInterval(id)
  }, [text, active])
  return (
    <span className={cn(active && shown.length < text.length && "typed-cursor")}>
      {shown}
    </span>
  )
}

export function ConsoleCard() {
  const [tab, setTab] = useState<Tab>("CLI")
  const tabsRef = useRef<HTMLDivElement>(null)

  return (
    <div
      className="console-card parallax w-[min(396px,42vw)] min-w-[300px] overflow-hidden"
      style={{
        transform:
          "translate3d(calc(var(--px,0)*-10px), calc(var(--py,0)*-10px), 0)",
      }}
    >
      {/* tabs row */}
      <div
        ref={tabsRef}
        className="grid items-center border-b border-[rgba(255,240,199,0.14)] px-1"
        style={{ gridTemplateColumns: "repeat(3,minmax(0,77px)) 1fr auto" }}
      >
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn("console-tab focus-ring text-center", tab === t && "active")}
          >
            {t}
          </button>
        ))}
        <span />
        <div className="flex items-center gap-1.5 pr-2">
          <span className="size-2.5 rounded-[2px] border border-[rgba(255,240,199,0.3)]" />
          <span className="h-2.5 w-6 rounded-[2px] border border-[rgba(255,240,199,0.3)]" />
        </div>
      </div>

      {/* panes */}
      <div className="console-pane p-4">
        {tab === "CLI" && (
          <pre className="m-0 whitespace-pre-wrap">
            <span className="text-accent-2">$</span> nimbus storage create \{"\n"}
            {"  "}--workspace prod-web \{"\n"}
            {"  "}--tier encrypted-fast \{"\n"}
            {"  "}--region eu-central{"\n"}
            <span className="text-accent">
              <Typed text="storage pool web-db-test queued" active={tab === "CLI"} />
            </span>
          </pre>
        )}

        {tab === "API" && (
          <pre className="m-0 whitespace-pre-wrap">
            <span className="text-accent-2">POST</span> /v1/storage/pools{"\n"}
            {"{"}
            {"\n"}
            {"  "}name: <span className="text-accent">"web-db-test"</span>,{"\n"}
            {"  "}tier: <span className="text-accent">"encrypted-fast"</span>,{"\n"}
            {"  "}quota: <span className="text-accent">"8 TiB"</span>
            {"\n"}
            {"}"}
            {"\n"}
            <span className="text-accent">
              <Typed
                text="202 accepted: provisioning policy attached"
                active={tab === "API"}
              />
            </span>
          </pre>
        )}

        {tab === "Console" && (
          <div className="grid gap-2.5">
            <div className="console-input">
              <span className="text-muted">name:&nbsp;</span>
              <Typed text="web-db-test" active={tab === "Console"} />
            </div>
            <div className="console-input select">
              <span className="text-muted">image:&nbsp;</span>ubuntu-24.04-noble
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="console-input select">
                <span className="text-muted">mem:&nbsp;</span>8 GiB
              </div>
              <div className="console-input">
                <span className="text-muted">cpus:&nbsp;</span>2
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
