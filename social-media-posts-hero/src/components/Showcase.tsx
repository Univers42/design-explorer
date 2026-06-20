import { Heart, MessageCircle, Camera, AtSign, Briefcase, Music2 } from "lucide-react"
import { posts, NETWORK_LABEL, type Post } from "@/data"
import { Tape, Tack, ScribbleUnderline, StarDoodle } from "@/components/Doodles"
import { cn } from "@/lib/utils"

const ICONS: Record<Post["network"], typeof Camera> = {
  instagram: Camera,
  twitter: AtSign,
  linkedin: Briefcase,
  tiktok: Music2,
}

function fmt(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : `${n}`
}

function PostCard({ post }: { post: Post }) {
  const Icon = ICONS[post.network]
  return (
    <article
      className={cn(
        "wobble ink-border-3 ink-shadow group relative flex flex-col p-4 transition-transform hover:-translate-y-1 jitter",
        post.rotation
      )}
      style={{ background: post.color }}
    >
      {post.tape && <Tape className="absolute -top-3.5 right-5 rot-r" />}
      {post.pin && (
        <Tack className="absolute -top-4 left-1/2 size-8 -translate-x-1/2" />
      )}

      <header className="flex items-center justify-between">
        <span className="flex items-center gap-2">
          <span className="ink-border grid size-9 place-items-center rounded-full bg-paper">
            <Icon className="size-4 text-ink" strokeWidth={2.2} />
          </span>
          <span className="font-hand text-lg font-bold leading-none text-ink">
            {post.handle}
          </span>
        </span>
        <span className="wobble-pill ink-border bg-paper/80 px-2 py-0.5 font-body text-xs text-ink">
          {NETWORK_LABEL[post.network]}
        </span>
      </header>

      <p className="mt-3 flex-1 font-body text-lg leading-snug text-ink">
        {post.body}
      </p>

      <footer className="mt-4 flex items-center justify-between border-t-2 border-dashed border-ink/30 pt-3">
        <span className="flex items-center gap-4 font-body text-base text-ink-soft">
          <span className="flex items-center gap-1.5">
            <Heart className="size-4 fill-primary text-primary" /> {fmt(post.likes)}
          </span>
          <span className="flex items-center gap-1.5">
            <MessageCircle className="size-4" /> {fmt(post.comments)}
          </span>
        </span>
        <span className="wobble-pill ink-border bg-secondary px-2.5 py-0.5 font-hand text-sm font-bold text-ink">
          {post.tone}
        </span>
      </footer>
    </article>
  )
}

export function Showcase() {
  return (
    <section id="showcase" className="relative px-4 py-20 sm:px-6">
      <StarDoodle className="absolute right-[10%] top-10 size-10 text-secondary-foreground/30 doodle-float" />
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-marker text-2xl text-primary">straight from the sketchbook</p>
          <h2 className="font-hand relative mt-1 inline-block text-4xl font-bold text-ink sm:text-5xl">
            A wall of posts, all hand-drawn
            <ScribbleUnderline className="absolute -bottom-3 left-1/2 h-5 w-64 -translate-x-1/2 text-primary" />
          </h2>
          <p className="mx-auto mt-7 max-w-lg font-body text-xl text-ink-soft">
            Every card below was generated from a single sentence — then pinned
            straight onto the board. Pick one, recolour it, and ship.
          </p>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}

          {/* "draw your own" tile */}
          <a
            href="#start"
            className="wobble ink-dashed group flex min-h-52 flex-col items-center justify-center gap-2 bg-card/50 p-6 text-center transition-colors hover:bg-secondary/60 rot-r"
          >
            <span className="font-hand text-5xl text-primary transition-transform group-hover:scale-110">
              +
            </span>
            <span className="font-hand text-xl font-bold text-ink">
              Draw your own post
            </span>
            <span className="font-body text-base text-ink-soft">
              Type one line. We'll sketch the rest.
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
