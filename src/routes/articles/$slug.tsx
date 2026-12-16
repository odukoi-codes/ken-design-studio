import { createFileRoute, Link, notFound } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"
import { MarkdownContent } from "@/components/markdown-content"
import { articles } from "@/data/articles"

const contentModules = import.meta.glob<string>("../../data/content/articles/*.md", {
  query: "?raw",
  import: "default",
})

export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ params }) => {
    const article = articles.find((item) => item.slug === params.slug)
    const loadContent = contentModules[`../../data/content/articles/${params.slug}.md`]
    if (!article || !loadContent) throw notFound()
    const content = await loadContent()
    return { article, content }
  },
  head: ({ loaderData }) => {
    const article = loaderData?.article
    return {
      meta: [
        { title: article ? `${article.title} — Ken Designers` : "Article not found — Ken Designers" },
        { name: "description", content: article?.excerpt ?? "The requested article could not be found." },
        ...(article
          ? [
              { property: "og:title", content: article.title },
              { property: "og:description", content: article.excerpt },
              { property: "og:type", content: "article" },
              { property: "og:image", content: article.image },
              { name: "twitter:card", content: "summary_large_image" },
              { name: "twitter:image", content: article.image },
            ]
          : [{ name: "robots", content: "noindex" }]),
      ],
      ...(article
        ? {
            scripts: [{
              type: "application/ld+json",
              children: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.excerpt, image: article.image, author: { "@type": "Organization", name: "Ken Designers" } }),
            }],
          }
        : {}),
    }
  },
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
})

function ArticlePage() {
  const { content, article } = Route.useLoaderData()
  return (
    <main className="px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <div className="mx-auto mb-8 flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <Link to="/articles" className="flex items-center gap-2 text-sm font-bold text-foreground/60 hover:text-foreground"><ArrowLeft className="size-4" /> All articles</Link>
        <p className="text-xs font-semibold text-foreground/40">{article.category} · {article.date} · {article.readTime}</p>
      </div>
      <MarkdownContent content={content} />
    </main>
  )
}

function ArticleNotFound() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-40 text-center">
      <h1 className="display text-6xl">Article not found<span className="text-red">.</span></h1>
      <Link to="/articles" className="mt-8 inline-block rounded-full bg-blue px-6 py-3 font-bold text-foreground">Browse the journal</Link>
    </main>
  )
}
