# Aurum — premium fintech/crypto landing page

A standalone, premium marketing site built as a showcase of:

- **ui-ux-pro-max skill** — drove the design system: gold (trust) + purple (tech)
  palette on a slate-900 base, Orbitron/JetBrains Mono/Inter type, a
  trust-signal-heavy layout, and the WCAG-oriented checklist.
- **shadcn/ui MCP server** — the `button`, `card`, `badge`, `accordion` and
  `tabs` components are the real shadcn/ui v4 sources pulled via the MCP, and the
  token contract is shaped after the MCP's "Bold Tech" theme.

## Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS v4 · shadcn/ui · radix-ui · lucide-react

## Run it (Docker only — no host installs)

```bash
# from the repo root
docker compose up -d --build aurum
# then open http://localhost:8088

# or standalone
docker build -t aurum:latest ./aurum
docker run --rm -p 8088:80 aurum:latest
```

The Docker build is multi-stage: Node builds the static bundle, nginx serves it.

## Sections

Navbar · Hero (live portfolio card) · Stats · Markets (tabbed, sparklines) ·
Features · Security/trust · Pricing (billing toggle) · FAQ (accordion) · CTA ·
Footer with risk disclosure.

> Demo only — not a real financial product.
