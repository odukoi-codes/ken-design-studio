import { createFileRoute, Link } from "@tanstack/react-router"
import { z } from "zod"
import { PageHero } from "@/components/page-hero"
import { WorkCard } from "@/components/work-card"
import { projects } from "@/data/projects"

const filters = ["All", "Ecommerce", "POS Systems", "Travel", "Real Estate", "Education", "Brands", "Portfolio"]
const searchSchema = z.object({ filter: z.string().default("All").catch("All") })

export const Route = createFileRoute("/work/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Work — Ken Designers" },
      { name: "description", content: "Websites, stores, POS systems and digital platforms built for real businesses in Kenya and beyond." },
      { property: "og:title", content: "Work — Ken Designers" },
      { property: "og:description", content: "Explore twenty projects where strategy, design and engineering produce real results." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://kendesigners.com/work/goodmorning-pos.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://kendesigners.com/work/goodmorning-pos.webp" },
    ],
  }),
  component: WorkPage,
})

function WorkPage() {
  const { filter: rawFilter } = Route.useSearch()
  const filter = filters.includes(rawFilter) ? rawFilter : "All"
  const visible = filter === "All" ? projects : projects.filter((project) => project.group === filter)

  return (
    <main>
      <PageHero
        title={<>Work<span className="text-blue">.</span></>}
        description="A selection of projects where strategy, design and engineering work together to produce real results. Each one reflects our approach: understand the business, solve the concrete problem, build something that converts and scales."
      />
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="mb-10 flex flex-wrap gap-2 border-t border-foreground/10 pt-6" aria-label="Filter projects">
          {filters.map((item) => (
            <Link
              key={item}
              to="/work"
              search={{ filter: item }}
              aria-pressed={filter === item}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                filter === item
                  ? "border-blue bg-blue text-foreground"
                  : "border-foreground/10 bg-panel text-foreground/60 hover:text-foreground"
              }`}
            >
              {item}
            </Link>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">Showing {visible.length} projects</p>
        <div className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <WorkCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      </section>
    </main>
  )
}
