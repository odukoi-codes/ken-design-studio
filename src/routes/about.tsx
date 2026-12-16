import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { StatsGrid } from "@/components/stats-grid"

const awards = [
  ["Digitally Fit Awards by KEOnline", "Best Software Firm of the Year 2026", "Won"],
  ["Digitally Fit Awards by KEOnline", "Best Software Developer of the Year 2026", "Won"],
  ["Kenya Ecommerce Awards", "Best E-Commerce Website Developer of the Year", "Won"],
  ["Kenya Ecommerce Awards", "Best E-Commerce Agency", "Won"],
  ["Vibrant Digital Africa Awards", "Best E-Commerce Agency", "Nominated"],
  ["Vibrant Digital Africa Awards", "Best Use of AI for E-Commerce", "Nominated"],
]

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Studio — Ken Designers" },
      { name: "description", content: "An independent Nairobi web design and development studio led by award-winning developer Ken Murithi." },
      { property: "og:title", content: "Web Design & Development in Nairobi — Ken Designers" },
      { property: "og:description", content: "Built in Nairobi. Judged nationally. More than 300 businesses served." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://kendesigners.com/studio/ken-suit.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://kendesigners.com/studio/ken-suit.webp" },
    ],
  }),
  component: AboutPage,
})

function AboutPage() {
  return (
    <main>
      <PageHero
        blue
        title={<>Web Design &<br />Development<span className="text-yellow">.</span></>}
        description="We are an independent studio specialised in websites and digital platforms, from the identity of your brand to the system that runs your business. We work with founders and teams who want to build something that lasts."
      />
      <section className="mx-auto max-w-5xl px-6 py-28 text-center md:py-40">
        <p className="mb-8 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">( About us )</p>
        <p className="text-3xl font-semibold leading-tight tracking-[-0.035em] md:text-5xl">
          Investing in your website is not an expense. It is the decision that separates businesses that grow <span className="text-foreground/20">from businesses that survive. We have spent years proving that for Kenyan companies, one launch at a time.</span>
        </p>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-20">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-panel">
            <img src="https://kendesigners.com/studio/ken-suit.webp" alt="Ken Murithi, founder and lead developer of Ken Designers, in a black suit" width={1000} height={1250} fetchPriority="high" className="size-full object-cover object-top" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">( The founder )</p>
            <h2 className="display mt-6 text-6xl md:text-8xl">Ken Murithi<span className="text-blue">.</span></h2>
            <p className="mt-8 text-base leading-8 text-foreground/60">Ken is a developer who has spent years building for one specific market: businesses that sell to East Africans. That focus shows in details most agencies never touch, from M-Pesa flows that do not drop transactions to delivery logic that understands how Kenya actually ships.</p>
            <p className="mt-5 text-base leading-8 text-foreground/60">The work has been judged nationally. At the 2026 Digitally Fit Awards, Ken Designers was named Best Software Firm of the Year and Ken Best Software Developer of the Year. Along the way the studio has served more than 300 businesses.</p>
            <Link to="/who-is-ken" className="group mt-8 inline-flex items-center gap-2 font-bold text-blue">Who is Ken? <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" /></Link>
            <div className="mt-10 flex flex-wrap gap-2">
              {["WordPress", "WooCommerce", "Next.js", "M-Pesa Daraja", "React Native", "PostgreSQL", "Claude AI", "GSAP"].map((tool) => <span key={tool} className="rounded-full border border-foreground/10 bg-panel px-4 py-2 text-xs font-semibold text-foreground/60">{tool}</span>)}
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <h2 className="display mb-12 text-5xl md:text-7xl">Recognised for the work<span className="text-yellow">.</span></h2>
        <div className="grid gap-3 md:grid-cols-2">
          {awards.map(([organisation, title, status]) => (
            <article key={title + organisation} className="rounded-2xl border border-foreground/5 bg-panel p-7">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{organisation}</p>
              <h3 className="mt-4 text-xl font-extrabold leading-tight">{title}</h3>
              <p className={`mt-5 text-sm font-bold ${status === "Won" ? "text-yellow" : "text-violet"}`}>{status}</p>
            </article>
          ))}
        </div>
      </section>
      <StatsGrid />
    </main>
  )
}
