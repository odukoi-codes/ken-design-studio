import { createFileRoute, Link, notFound } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"
import { MarkdownContent } from "@/components/markdown-content"
import { services } from "@/data/services"

const contentModules = import.meta.glob<string>("../../data/content/services/*.md", {
  query: "?raw",
  import: "default",
})

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => {
    const service = services.find((item) => item.slug === params.slug)
    const loadContent = contentModules[`../../data/content/services/${params.slug}.md`]
    if (!service || !loadContent) throw notFound()
    const content = await loadContent()
    return { service, content }
  },
  head: ({ loaderData }) => {
    const service = loaderData?.service
    return {
      meta: [
        { title: service ? `${service.name} in Kenya — Ken Designers` : "Service not found — Ken Designers" },
        { name: "description", content: service?.description ?? "The requested service could not be found." },
        ...(service
          ? [
              { property: "og:title", content: `${service.name} in Kenya — Ken Designers` },
              { property: "og:description", content: service.description },
              { property: "og:type", content: "website" },
              { property: "og:image", content: service.image },
              { name: "twitter:card", content: "summary_large_image" },
              { name: "twitter:image", content: service.image },
            ]
          : [{ name: "robots", content: "noindex" }]),
      ],
    }
  },
  component: ServicePage,
  notFoundComponent: ServiceNotFound,
})

function ServicePage() {
  const { content } = Route.useLoaderData()
  return (
    <main className="px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <Link to="/services" className="mx-auto mb-10 flex max-w-6xl items-center gap-2 text-sm font-bold text-foreground/60 hover:text-foreground">
        <ArrowLeft className="size-4" /> All services
      </Link>
      <MarkdownContent content={content} />
    </main>
  )
}

function ServiceNotFound() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-40 text-center">
      <h1 className="display text-6xl">Service not found<span className="text-red">.</span></h1>
      <Link to="/services" className="mt-8 inline-block rounded-full bg-blue px-6 py-3 font-bold text-foreground">Explore services</Link>
    </main>
  )
}
