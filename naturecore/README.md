# Naturecore — renewable-energy SaaS

A full, functional landing page for a clean-energy platform, built from the spec
and expanded into a complete site.

## Spec-accurate pieces

- **`<BoomerangVideoBg>`** — plays the source video once, captures every frame
  (`requestVideoFrameCallback`, 60fps `setInterval` fallback, downscaled to
  960px), then plays them back forward-then-reverse at 30fps on a canvas. Video
  is **downloaded to `/public/boomerang.mp4` at build time** and served
  same-origin (so canvas capture isn't CORS-tainted).
- **`<StaggeredFade>`** — splits a heading into characters, each fading in
  staggered by `i*0.03s` (0.3s each), via `useInView({ once: true })`.
- **`<FadeDown>`** — `{opacity:0,y:-20}` → `{opacity:1,y:0}` on entering view.
- **`.liquid-glass`** utility — exact gradient-border glass via `mask-composite`.
- `.tracking-tight-custom` (-0.06em) and the `@keyframes scroll` marquee.

## Full functional site

Sticky liquid-glass nav (anchor scroll) · Hero (boomerang bg) · partner marquee ·
Features · How-it-works · Stats · Pricing (monthly/yearly toggle) · FAQ
(accordion) · working "free design" form (validation + success) · footer.

## Skill + MCP

- **ui-ux-pro-max** → Organic Biophilic direction (nature green `#059669` + solar
  gold, rounded, generous whitespace); spec wins on Inter + `#F7F7F7`.
- **shadcn/ui MCP** → `button`, `accordion`, `input`, `label` are real shadcn/ui
  sources from the MCP.

## Stack

React 19 · Vite 8 · TypeScript · Tailwind v4 · motion (Framer Motion) ·
lucide-react · Inter

## Run (Docker only)

```bash
docker compose up -d --build naturecore   # → http://localhost:8092
```

> Demo only. Inter loads from Google Fonts; the clip is self-hosted.
