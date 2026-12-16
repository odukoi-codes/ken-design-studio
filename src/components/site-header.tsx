import { Link } from "@tanstack/react-router"
import { Menu, X } from "lucide-react"
import { useState } from "react"

const links = [
  { to: "/work", label: "Work", count: "20" },
  { to: "/services", label: "Services" },
  { to: "/achievements", label: "Awards" },
  { to: "/articles", label: "Articles" },
  { to: "/about", label: "Studio" },
  { to: "/bonga", label: "Bonga", count: "app" },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-4">
      <nav
        aria-label="Main navigation"
        className="pointer-events-auto relative flex items-center gap-1 rounded-full border border-foreground/10 bg-background/90 p-1.5 shadow-2xl shadow-background/30 backdrop-blur-xl"
      >
        <Link
          to="/"
          aria-label="Ken Designers home"
          onClick={() => setOpen(false)}
          className="display px-3 py-2 text-xl tracking-tight text-foreground"
        >
          ken<span className="text-blue">.</span>
        </Link>
        <div className="hidden items-center md:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              activeProps={{ className: "text-foreground" }}
              className="rounded-full px-3 py-2 text-sm font-semibold text-foreground/65 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              {link.label}
              {"count" in link && link.count ? (
                <sup className="ml-0.5 text-[9px] text-yellow">{link.count}</sup>
              ) : null}
            </Link>
          ))}
        </div>
        <Link
          to="/contact"
          className="hidden rounded-full bg-violet px-5 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-blue md:block"
        >
          Talk to us
        </Link>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex size-10 items-center justify-center rounded-full text-foreground md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        {open ? (
          <div className="absolute inset-x-0 top-[calc(100%+0.75rem)] rounded-3xl border border-foreground/10 bg-panel p-3 shadow-2xl md:hidden">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold text-foreground/80 hover:bg-foreground/5"
              >
                {link.label}
                {"count" in link && link.count ? (
                  <span className="text-xs text-yellow">{link.count}</span>
                ) : null}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-2xl bg-violet px-4 py-3 text-center font-bold text-foreground"
            >
              Talk to us
            </Link>
          </div>
        ) : null}
      </nav>
    </header>
  )
}
