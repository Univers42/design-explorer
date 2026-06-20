# micro — Waitlist Hero

A full-viewport, no-scroll dark hero with the signature **boomerang-video-on-canvas**
effect: one video, rendered as three synced canvas slices that ping-pong
forward/reverse without `currentTime` seeking.

Built on:

- **ui-ux-pro-max skill** — its "Waitlist / Coming Soon" pattern (prominent email
  capture + waitlist-count social proof) and its checklist (cursor-pointer, focus
  rings, 150–300ms transitions, reduced-motion). The skill's AVOID list for this
  pattern is literally "no video / static / poor mobile" — so the boomerang is
  on-strategy. Palette kept monochrome dark per the spec (no purple/indigo).
- **shadcn/ui MCP** — the waitlist `input` and `button` are the real shadcn/ui v4
  sources pulled via the MCP.

## The boomerang technique (the non-obvious part)

1. Play the source video forward once; capture each unique frame (via
   `requestVideoFrameCallback`, rAF fallback) into a downscaled offscreen canvas.
2. On `ended`, freeze the captured frames.
3. A 30 FPS rAF loop ping-pongs an index through the frames (flip direction at the
   ends). No `currentTime` seeking — that lags.

Each frame is `cover`-fitted across the visible canvases treated as one
continuous surface, then sliced one column per canvas. Respects
`prefers-reduced-motion` (shows a single static frame).

The video is **downloaded into `/public/boomerang.mp4` at Docker build time** and
served same-origin (so the canvas isn't CORS-tainted and there's no CloudFront
streaming lag at runtime).

## Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS v4 · shadcn/ui · Inter

## Run it (Docker only — no host installs)

```bash
# from the repo root
docker compose up -d --build waitlist-hero
# then open http://localhost:8089

# or standalone
docker build -t waitlist-hero:latest ./waitlist-hero
docker run --rm -p 8089:80 waitlist-hero:latest
```

> Demo only — not a real product.
