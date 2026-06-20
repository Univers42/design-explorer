import { Check } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { PLATFORM_TABS } from "@/data"

export function Platform() {
  return (
    <section
      id="platform"
      className="border-y border-border bg-card/40 grid-bg"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-16">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            // The loop
          </span>
          <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-foreground md:text-5xl">
            Detect.{" "}
            <span className="rgb-split text-foreground">Decide.</span> Defend.
          </h2>
        </div>

        <Tabs defaultValue="detect" className="gap-8">
          <TabsList className="w-full max-w-md">
            {PLATFORM_TABS.map((t) => (
              <TabsTrigger key={t.id} value={t.id}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {PLATFORM_TABS.map((t) => (
            <TabsContent key={t.id} value={t.id}>
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <div>
                  <h3 className="text-2xl font-bold text-foreground md:text-3xl">
                    {t.heading}
                  </h3>
                  <p className="mt-4 max-w-md font-mono text-sm leading-relaxed text-muted-foreground">
                    {t.body}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {t.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-3 font-mono text-sm text-foreground/90"
                      >
                        <Check className="size-4 shrink-0 text-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* RGB-split panel mock */}
                <div className="scanlines relative aspect-[4/3] overflow-hidden border border-border bg-hero-bg">
                  <div className="absolute inset-0 grid-bg opacity-60" />
                  <div className="absolute inset-x-6 top-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                    <span className="rgb-split text-foreground">
                      {t.label} // node-01
                    </span>
                    <span className="flex items-center gap-1.5 text-primary">
                      <span className="size-1.5 animate-pulse bg-primary" />
                      live
                    </span>
                  </div>
                  <div className="absolute inset-x-6 bottom-6 space-y-2">
                    {[82, 64, 91].map((w, i) => (
                      <div key={i} className="h-2 w-full bg-secondary">
                        <div
                          className="h-full bg-primary"
                          style={{
                            width: `${w}%`,
                            boxShadow:
                              "-2px 0 var(--rgb-red), 2px 0 var(--rgb-cyan)",
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/50 aberrate" />
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
