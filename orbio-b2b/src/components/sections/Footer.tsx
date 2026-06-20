import * as React from "react"
import { Globe, Share2, MessageCircle, AtSign, ArrowRight } from "lucide-react"

import { Logo } from "@/components/Logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const columns = [
  {
    title: "Product",
    links: ["Apps", "Integrations", "Pricing", "Security", "What's new"],
  },
  {
    title: "Solutions",
    links: ["Startups", "Mid-market", "Enterprise", "Retail", "Manufacturing"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Help center", "API reference", "Community", "Status"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Customers", "Partners", "Contact"],
  },
]

export function Footer() {
  const [email, setEmail] = React.useState("")
  const [subscribed, setSubscribed] = React.useState(false)

  function onSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) setSubscribed(true)
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_2fr]">
          <div>
            <button onClick={scrollToTop} aria-label="Back to top" className="cursor-pointer">
              <Logo light />
            </button>
            <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
              The all-in-one platform to run your entire company. 12 integrated apps, one login.
            </p>

            <form onSubmit={onSubscribe} className="mt-6 max-w-sm">
              <label htmlFor="footer-email" className="text-sm font-semibold">
                Get product updates
              </label>
              {subscribed ? (
                <p className="mt-2 text-sm text-success">You're subscribed — watch your inbox.</p>
              ) : (
                <div className="mt-2 flex gap-2">
                  <Input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                    className="bg-white/10 text-white placeholder:text-primary-foreground/50 border-white/15"
                    aria-label="Email address"
                  />
                  <Button type="submit" variant="brand" aria-label="Subscribe">
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              )}
            </form>

            <div className="mt-6 flex gap-2">
              {[
                { Icon: Globe, label: "Website" },
                { Icon: Share2, label: "Social" },
                { Icon: MessageCircle, label: "Community" },
                { Icon: AtSign, label: "Newsletter" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-lg border border-white/15 text-primary-foreground/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-bold">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        onClick={(e) => {
                          e.preventDefault()
                          scrollToTop()
                        }}
                        className="text-sm text-primary-foreground/70 transition-colors hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Orbio Inc. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-primary-foreground/60">
            <a href="#top" onClick={(e) => { e.preventDefault(); scrollToTop() }} className="transition-colors hover:text-white">Privacy</a>
            <a href="#top" onClick={(e) => { e.preventDefault(); scrollToTop() }} className="transition-colors hover:text-white">Terms</a>
            <a href="#top" onClick={(e) => { e.preventDefault(); scrollToTop() }} className="transition-colors hover:text-white">SOC 2</a>
            <a href="#top" onClick={(e) => { e.preventDefault(); scrollToTop() }} className="transition-colors hover:text-white">GDPR</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
