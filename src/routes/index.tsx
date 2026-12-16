import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { FaqList, type Faq } from "@/components/faq-list"
import { StatsGrid } from "@/components/stats-grid"
import { WorkCard } from "@/components/work-card"
import { projects } from "@/data/projects"
import { services } from "@/data/services"
import heroPoster from "@/assets/hero-poster.asset.json"

const meta = {
  title: "Ken Designers — Websites that generate real customers",
  description:
    "Kenya's Best Software Firm of the Year 2026. Websites, online stores, apps and POS systems for 300+ businesses, built in Nairobi.",
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: meta.title },
      { name: "description", content: meta.description },
      { property: "og:title", content: meta.title },
      { property: "og:description", content: meta.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
})

const tech = [
  ["Next.js", "React framework for fast production apps", "nextjs"],
  ["React", "Component-based user interfaces", "react"],
  ["TypeScript", "Typed JavaScript that scales safely", "typescript"],
  ["JavaScript", "The language that runs the web", "javascript"],
  ["Python", "Backend logic, automation and AI", "python"],
  ["Flask", "Lightweight Python web framework", "flask"],
  ["PostgreSQL", "Powerful, reliable relational database", "postgresql"],
  ["MongoDB", "Flexible document database", "mongodb"],
  ["WordPress", "Custom themes and WooCommerce stores", "wordpress"],
] as const

const faqs: Faq[] = [
  {
    question: "What does Ken Designers actually do?",
    answer:
      "We design and build websites, online stores, mobile apps, POS systems, CMS and custom software for businesses in Kenya and East Africa, plus M-Pesa integration, SEO and AI tooling. We were named Best Software Firm of the Year 2026 at the Digitally Fit Awards and have served more than 300 businesses.",
  },
  {
    question: "How long does a website take?",
    answer:
      "A standard business website ships in two to three weeks from the day we receive your content. Larger platforms are scheduled in clear milestones inside your written quotation.",
  },
  {
    question: "Why WordPress and Next.js, not one or the other?",
    answer:
      "The tool follows the job. WordPress suits many content-led sites and stores; Next.js is ideal for custom platforms and workflows. We recommend the option that fits your team, budget and long-term needs.",
  },
  {
    question: "Can you integrate M-Pesa properly?",
    answer:
      "Yes. We build and test M-Pesa Daraja integrations, including STK push, till and paybill reconciliation, confirmation-code checks and real transaction testing before launch.",
  },
  {
    question: "How do payments for the project work?",
    answer:
      "Every project begins with a written quotation stating scope, price and timeline. Work starts on the agreed deposit, with the balance tied to the delivery milestones in that quotation.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. Hosting, maintenance and growth support are available after launch, with direct access to the developer who built your system rather than an anonymous ticket queue.",
  },
]

function Index() {
  return (
    <main className="overflow-hidden">
      <section className="relative m-3 h-[88svh] min-h-[580px] overflow-hidden rounded-3xl bg-background md:h-[92svh]">
        <video
          className="absolute inset-0 size-full object-cover"
          src="https://kendesigners.com/media/hero.mp4"
          poster={heroPoster.url}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[radial-gradient(130%_115%_at_50%_42%,transparent_30%,var(--background)_100%)] opacity-80" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/40" />
        <div className="hero-copy absolute inset-x-0 bottom-0 flex flex-col justify-between gap-8 p-6 md:flex-row md:items-end md:p-12">
          <div>
            <h1 className="display max-w-4xl text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
              Websites that generate real customers<span className="text-red">.</span>
            </h1>
            <p className="mt-6 max-w-md text-sm font-medium leading-6 text-foreground/70">
              Kenya's Best Software Firm of the Year 2026. Websites, online stores, apps and POS systems for 300+ businesses, built in Nairobi.
            </p>
          </div>
          <a
            href="https://wa.me/254758958928?text=Hi%20Ken%20Designers%2C%20I%27m%20interested%20in%20a%20new%20website."
            target="_blank"
            rel="noreferrer"
            className="group flex w-full items-center justify-between gap-5 rounded-full bg-blue p-2 pl-5 text-sm font-semibold text-foreground shadow-[0_0_35px_color-mix(in_oklab,var(--blue)_35%,transparent)] sm:w-auto md:min-w-80"
          >
            <span className="pl-1">Need a website?</span>
            <span className="rounded-full bg-foreground px-5 py-3 text-background transition-transform group-hover:-rotate-2">
              Talk to us
            </span>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-28 text-center md:py-44">
        <p className="mb-8 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">( Studio )</p>
        <p className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-4xl md:text-6xl">
          At Ken Designers we believe getting your business online should not be complicated. We design, build and run websites, online stores, mobile apps, POS systems and custom software for the East African market, for more than 300 businesses so far. <span className="text-foreground/25">Real customers, not just likes.</span>
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">( Our Tech Stack )</p>
          <h2 className="display mb-5 text-4xl md:text-6xl">Our Tech Stack<span className="text-blue">.</span></h2>
          <p className="leading-7 text-foreground/55">We use modern, powerful tools to build solutions that are fast, secure, and ready to scale.</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tech.map(([name, description, icon]) => (
            <article key={name} className="group flex items-center gap-5 rounded-2xl border border-foreground/5 bg-panel p-6 transition-colors hover:border-blue/40">
              <img
                src={`https://kendesigners.com/tech/${icon}.svg`}
                alt={`${name} logo`}
                width={44}
                height={44}
                loading="lazy"
                className="size-11 shrink-0"
              />
              <div>
                <h3 className="font-extrabold text-foreground">{name}</h3>
                <p className="mt-1 text-xs leading-5 text-foreground/50">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">( Selected work )</p>
            <h2 className="display text-6xl md:text-8xl">Work<span className="text-blue">.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-foreground/55">
            Every project we take is a chance to transform a business. Identities built on strategy, design with purpose, and results you can measure.
          </p>
        </div>
        <div className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project) => <WorkCard key={project.slug} project={project} />)}
        </div>
        <div className="mt-14 text-center">
          <Link to="/work" className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-4 text-sm font-bold text-background">
            View all projects (20)
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto mb-12 max-w-7xl px-5 md:px-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">( What we do )</p>
          <h2 className="display text-5xl md:text-8xl">What we do best<span className="text-violet">.</span></h2>
        </div>
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 md:px-[max(2rem,calc((100vw-80rem)/2))]">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              to="/services/$slug"
              params={{ slug: service.slug }}
              className="group w-72 shrink-0 snap-center rounded-2xl bg-panel p-7 transition-colors hover:bg-panel-2 md:w-80"
            >
              <p className="text-right text-xs font-bold text-violet">{String(index + 1).padStart(2, "0")}</p>
              <p className="display my-8 text-center text-7xl text-foreground/90">{service.shortName.slice(0, 2)}</p>
              <h3 className="text-lg font-extrabold">{service.name}</h3>
              <p className="mt-3 text-xs leading-6 text-foreground/50">{service.description}</p>
              <ArrowUpRight className="mt-6 size-5 text-blue transition-transform group-hover:rotate-45" />
            </Link>
          ))}
        </div>
      </section>

      <StatsGrid />

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
          <figure>
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-panel">
              <img
                src="https://kendesigners.com/studio/ken-suit.webp"
                alt="Ken Murithi, founder and lead developer of Ken Designers, in a black suit"
                width={1000}
                height={1250}
                loading="lazy"
                className="size-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-4 text-xs font-bold text-foreground/65">Ken Murithi · Founder, Lead Developer</figcaption>
          </figure>
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">( The studio )</p>
            <h2 className="display text-5xl md:text-7xl">Built in Nairobi. Judged nationally<span className="text-yellow">.</span></h2>
            <p className="mt-8 max-w-xl text-base leading-8 text-foreground/60">
              Best Software Firm of the Year 2026, led by Ken Murithi, Best Software Developer of the Year 2026 at the Digitally Fit Awards. 300+ businesses served. One team, every discipline: design, engineering, payments and SEO.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="rounded-full bg-foreground px-6 py-3 text-sm font-bold text-background">About the studio</Link>
              <Link to="/who-is-ken" className="rounded-full border border-foreground/15 px-6 py-3 text-sm font-bold text-foreground hover:bg-foreground/5">Who is Ken?</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="display mb-14 text-6xl md:mb-20 md:text-9xl">FAQ<span className="text-red">.</span></h2>
        <div className="grid items-start gap-10 md:grid-cols-[300px_1fr] md:gap-14">
          <figure className="max-w-xs">
            <img
              src="https://kendesigners.com/media/faq-editorial.webp"
              alt="Editorial red-toned portrait of a creative holding a monitor showing a shopping cart icon"
              width={800}
              height={800}
              loading="lazy"
              className="aspect-square w-full rounded-3xl object-cover"
            />
            <figcaption className="mt-4 text-xs font-bold leading-6 text-foreground/60">
              We believe in total transparency. If you cannot find what you are looking for here, message us on WhatsApp and we will sort it out together.
            </figcaption>
          </figure>
          <FaqList items={faqs} />
        </div>
      </section>
    </main>
  )
}
