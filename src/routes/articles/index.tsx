import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRight, Search } from "lucide-react"
import { z } from "zod"
import { PageHero } from "@/components/page-hero"
import { articles, type Article } from "@/data/articles"

const searchSchema = z.object({
  q: z.string().default("").catch(""),
  category: z.string().default("All").catch("All"),
})

export const Route = createFileRoute("/articles/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Articles — Ken Designers Journal" },
      { name: "description", content: "Straight answers on websites, M-Pesa, POS systems, ecommerce and getting found on Google in Kenya." },
      { property: "og:title", content: "Articles — Ken Designers Journal" },
      { property: "og:description", content: "Research, practical checklists and buying decisions for building and selling online in Kenya." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://kendesigners.com/articles/order-website/cover.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://kendesigners.com/articles/order-website/cover.webp" },
    ],
  }),
  component: ArticlesPage,
})

function ArticleCard({ article }: { article: Article }) {
  return (
    <Link to="/articles/$slug" params={{ slug: article.slug }} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-panel">
      <div className="aspect-[16/10] overflow-hidden bg-panel-2">
        <img
          src={article.image}
          alt={article.alt}
          width={1280}
          height={800}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex grow flex-col p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue">{article.category}</p>
        <h2 className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-foreground">{article.title}</h2>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-foreground/50">{article.excerpt}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <p className="text-xs leading-5 text-foreground/40">{article.date}<br />{article.readTime}</p>
          <ArrowRight className="size-5 shrink-0 text-foreground transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}

function ArticlesPage() {
  const { q, category: rawCategory } = Route.useSearch()
  const navigate = Route.useNavigate()
  const categories = ["All", ...new Set(articles.map((article) => article.category))]
  const category = categories.includes(rawCategory) ? rawCategory : "All"
  const query = q.trim().toLowerCase()
  const visible = articles.filter((article) => {
    const matchesCategory = category === "All" || article.category === category
    const matchesQuery = !query || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(query)
    return matchesCategory && matchesQuery
  })
  const featured = articles[0]
  const showFeatured = featured && category === "All" && !query

  return (
    <main>
      <PageHero
        eyebrow="The Ken Designers journal"
        title={<>Articles<span className="text-blue">.</span></>}
        description="Straight answers on building and selling online in Kenya: websites, M-Pesa, POS systems and getting found on Google. Research, practical checklists and buying decisions, with references in our expanded guides."
        aside={<p className="text-xs font-semibold text-foreground/40">43 guides · from Ken Designers</p>}
      />
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        {showFeatured ? (
          <Link to="/articles/$slug" params={{ slug: featured.slug }} className="group mb-12 grid overflow-hidden rounded-3xl border border-yellow/25 bg-panel md:grid-cols-2">
            <img src={featured.image} alt={featured.alt} width={1280} height={800} fetchPriority="high" className="aspect-[16/10] size-full object-cover md:aspect-auto" />
            <div className="flex flex-col justify-center p-7 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-yellow">New · Buyer’s guide + free kit</p>
              <h2 className="mt-4 text-2xl font-extrabold leading-tight md:text-3xl">How to order a website in Kenya, the prepared way.</h2>
              <p className="mt-4 text-sm leading-7 text-foreground/55">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-yellow">Read the guide and get the free kit <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
          </Link>
        ) : null}

        <div className="mb-10 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-2" aria-label="Filter articles">
            {categories.map((item) => (
              <Link
                key={item}
                to="/articles"
                search={{ q, category: item }}
                aria-pressed={category === item}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${category === item ? "border-foreground bg-foreground text-background" : "border-foreground/10 bg-panel text-foreground/60"}`}
              >
                {item} <span className="opacity-50">{item === "All" ? articles.length : articles.filter((article) => article.category === item).length}</span>
              </Link>
            ))}
          </div>
          <label className="flex min-w-0 items-center gap-3 rounded-full border border-foreground/10 bg-panel px-5 py-3 xl:w-72">
            <Search className="size-4 shrink-0 text-foreground/45" />
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              value={q}
              onChange={(event) => navigate({ to: ".", replace: true, search: (previous) => ({ ...previous, q: event.target.value }) })}
              placeholder="Search articles"
              className="min-w-0 grow bg-transparent text-sm text-foreground outline-hidden placeholder:text-foreground/35"
            />
          </label>
        </div>
        <p className="sr-only" aria-live="polite">{visible.length} articles found</p>
        {visible.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.filter((article) => !showFeatured || article.slug !== featured.slug).map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
        ) : (
          <div className="rounded-3xl border border-foreground/10 bg-panel px-6 py-20 text-center">
            <h2 className="text-2xl font-extrabold">No guides found.</h2>
            <p className="mt-3 text-foreground/55">Try a different search or browse all articles.</p>
            <Link to="/articles" search={{ q: "", category: "All" }} className="mt-6 inline-block rounded-full bg-blue px-5 py-3 text-sm font-bold">Clear filters</Link>
          </div>
        )}
      </section>
    </main>
  )
}
