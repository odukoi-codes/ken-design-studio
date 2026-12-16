import { Link } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"

const footerLinks = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/achievements", label: "Awards" },
  { to: "/articles", label: "Articles" },
  { to: "/about", label: "Studio" },
  { to: "/who-is-ken", label: "Who is Ken?" },
  { to: "/bonga", label: "BONGA app" },
  { to: "/contact", label: "Contact" },
] as const

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-foreground/10 bg-background px-5 pb-8 pt-20 md:px-10 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          ( Your next chapter )
        </p>
        <div className="flex flex-col justify-between gap-10 border-b border-foreground/10 pb-16 md:flex-row md:items-end">
          <h2 className="display max-w-4xl text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
            Let’s build something real<span className="text-blue">.</span>
          </h2>
          <a
            href="https://wa.me/254758958928?text=Hi%20Ken%20Designers%2C%20I%27m%20interested%20in%20a%20new%20project."
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-blue px-6 py-4 text-sm font-bold text-foreground transition-transform hover:-translate-y-1"
          >
            Start a project
            <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
          </a>
        </div>
        <div className="grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link to="/" className="display text-3xl">
              ken<span className="text-blue">.</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-foreground/55">
              Websites, online stores, apps and systems built in Nairobi for businesses that want real customers, not just likes.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to} className="py-1 text-foreground/60 hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="space-y-3 text-sm text-foreground/60">
            <p className="font-bold text-foreground">Talk to Ken directly</p>
            <a className="block hover:text-blue" href="mailto:ken@kendesigners.com">
              ken@kendesigners.com
            </a>
            <a className="block hover:text-blue" href="tel:+254758958928">
              +254 758 958 928
            </a>
            <p>Nairobi · Kenya</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-foreground/10 pt-6 text-xs text-foreground/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ken Designers. Built with purpose in Nairobi.</p>
          <div className="flex gap-5">
            <Link to="/legal/privacy-policy" className="hover:text-foreground">Privacy</Link>
            <Link to="/legal/terms-of-service" className="hover:text-foreground">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
