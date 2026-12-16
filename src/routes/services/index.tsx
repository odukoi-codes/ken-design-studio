import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRight, Check } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { services } from "@/data/services"

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Web, Ecommerce, Apps & POS Services — Ken Designers" },
      { name: "description", content: "Websites, online stores, mobile apps, POS systems and custom software for businesses in Kenya and East Africa." },
      { property: "og:title", content: "Services — Ken Designers" },
      { property: "og:description", content: "One award-winning team for your online presence and the systems behind it." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://kendesigners.com/work/good-morning-babyshop.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://kendesigners.com/work/good-morning-babyshop.webp" },
    ],
  }),
  component: ServicesPage,
})

function ServicesPage() {
  return (
    <main>
      <PageHero
        title={<>Services<span className="text-violet">.</span></>}
        description="Websites, online stores, mobile apps, POS systems and custom software for businesses in Kenya and East Africa. One award-winning team for your online presence and the systems behind it."
      />
      <div className="mx-auto max-w-7xl space-y-24 px-5 pb-24 md:space-y-36 md:px-8">
        {services.map((service, index) => (
          <section key={service.slug} className="grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
            <div className={`aspect-[4/3] overflow-hidden rounded-3xl bg-panel ${index % 2 ? "md:order-2" : ""}`}>
              <img
                src={service.image}
                alt={service.alt}
                width={1200}
                height={900}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="size-full object-cover"
              />
            </div>
            <div className={index % 2 ? "md:order-1" : ""}>
              <p className="inline-flex rounded-full border border-blue px-4 py-1.5 text-xs font-bold text-blue">{service.shortName}</p>
              <h2 className="display mt-7 text-4xl md:text-6xl">{service.name}</h2>
              <p className="mt-6 text-lg font-semibold leading-8 text-violet">{service.description}</p>
              <ul className="mt-7 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-foreground/60">
                    <Check className="mt-1 size-4 shrink-0 text-blue" /> {feature}
                  </li>
                ))}
              </ul>
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-bold text-background"
              >
                {service.shortName} in Kenya
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
