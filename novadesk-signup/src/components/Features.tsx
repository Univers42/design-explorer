import {
  PanelsTopLeft,
  Hand,
  Eye,
  Sparkles,
  Boxes,
  Gauge,
} from "lucide-react"

const FEATURES = [
  {
    Icon: PanelsTopLeft,
    title: "Infinite canvas",
    body: "Spread documents, calls and dashboards across a boundless spatial canvas. Nothing is ever buried in a tab again.",
  },
  {
    Icon: Hand,
    title: "Gesture-native",
    body: "Pinch to grab, flick to send, splay to arrange. NovaDesk responds to natural gestures and a glance.",
  },
  {
    Icon: Eye,
    title: "Gaze focus",
    body: "Look at a window and it gently lifts toward you. The thing you're attending to is always the brightest.",
  },
  {
    Icon: Boxes,
    title: "Depth layers",
    body: "Push reference material back, pull active work forward. Real z-depth keeps your context organized.",
  },
  {
    Icon: Gauge,
    title: "Instant rooms",
    body: "Spin up a shared spatial room in one tap. Teammates appear as floating panes you can rearrange.",
  },
  {
    Icon: Sparkles,
    title: "Ambient assist",
    body: "An on-desk assistant drafts, summarizes and surfaces the next thing — quietly, in the periphery.",
  },
]

export function Features() {
  return (
    <section id="features" className="relative px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div id="overview" className="mx-auto max-w-2xl text-center">
          <span className="glass-cell inline-flex items-center gap-2 rounded-pill px-4 py-1.5 text-xs font-medium text-foreground/85">
            <Boxes size={13} className="text-[var(--accent-violet)]" />
            A desk with depth
          </span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for the way attention <span className="text-spatial">moves in space</span>
          </h2>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every surface is a pane of frosted glass you can grab, throw and stack.
            NovaDesk turns the flat desktop into a room you actually work inside.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ Icon, title, body }) => (
            <article
              key={title}
              className="gaze spatial-window flex flex-col gap-4 rounded-3xl p-6"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-[var(--accent-blue)]">
                <Icon size={22} />
              </span>
              <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
