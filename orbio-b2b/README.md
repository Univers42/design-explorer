# Orbio — All-in-one B2B business platform

A premium, fully-functional marketing + product-showcase site for **Orbio**, a fictional
"run your entire company on one platform" B2B suite (CRM, Sales, Invoicing, Accounting,
Inventory, HR, Projects, eCommerce, Manufacturing, Marketing, Helpdesk, POS).

Part of the Design Explorer gallery of Dockerized, AI-built sites.

## Sections

1. Sticky glass nav — logo, **Apps** mega-menu (12 modules), Solutions/Pricing/Resources links,
   "Book a demo" + "Start free" CTAs, working mobile hamburger, smooth-scroll anchors.
2. Hero — headline, dual CTA, drawn client wordmarks, and an animated pure-HTML/CSS/SVG
   product dashboard mockup (revenue chart, stat cards, pipeline bars).
3. Apps grid — 12 module cards with lucide icons, hover lift and blurbs.
4. Module deep-dive — shadcn **Tabs** (Projects / Invoicing / Inventory / CRM), each with
   benefit bullets and a bespoke CSS/SVG mockup (kanban, invoice, inventory table, pipeline).
5. Stats band — animated count-up counters on scroll.
6. Integrations — infinite marquee of integration chips.
7. Pricing — working monthly/annual toggle (prices update), 3 tiers, "Most popular" highlight.
8. Testimonials — auto-playing carousel with prev/next + dots.
9. FAQ — shadcn **Accordion**.
10. Final CTA — working "Book a demo" form (inline validation on blur, loading → success).
    Multi-column footer with newsletter signup.

A second "Book a demo" form lives in a shadcn **Dialog** triggered from the nav, hero and
pricing tier.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`, tokens via `@theme`)
- shadcn/ui v4 components on Radix UI (`radix-ui` unified package)
- `motion` (Framer Motion) for reveals, staggers, carousel, counters — respects
  `prefers-reduced-motion`
- `lucide-react` icons, `class-variance-authority`, `clsx`, `tailwind-merge`

## Design intelligence (ui-ux-pro-max skill)

- **Style:** Flat Design + Trust & Authority (B2B SaaS, clean, generous whitespace)
- **Palette:** Professional navy `#0F172A` primary, blue `#0369A1` CTA accent on `#F8FAFC`,
  emerald `#059669` for success — semantic tokens, 4.5:1+ contrast, visible focus rings
- **Typography:** Plus Jakarta Sans (Friendly/Enterprise SaaS pairing)
- **Pattern:** Social-proof + conversion landing structure

## shadcn/ui MCP

Component sources pulled from the shadcn MCP and adapted into `src/components/ui/`:
`button`, `card`, `badge`, `tabs`, `accordion`, `input`, `label`, `dialog`.
Registry imports (`@/registry/new-york-v4/ui/*`) were rewritten to `@/components/ui/*`.

## Run with Docker

```bash
docker build -t orbio-b2b:latest .
docker run -d --restart unless-stopped -p 8271:80 --name orbio-b2b orbio-b2b:latest
# open http://127.0.0.1:8271/
```
