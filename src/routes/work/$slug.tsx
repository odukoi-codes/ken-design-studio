import { createFileRoute, Link, notFound } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"
import { MarkdownContent } from "@/components/markdown-content"
import { projects } from "@/data/projects"

const contentModules = import.meta.glob<string>("../../data/content/work/*.md", {
  query: "?raw",
  import: "default",
})

export const Route = createFileRoute("/work/$slug")({
  loader: async ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug)
    const loadContent = contentModules[`../../data/content/work/${params.slug}.md`]
    if (!project || !loadContent) throw notFound()
    const content = await loadContent()
    return { project, content }
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project
    return {
      meta: [
        { title: project ? `${project.title} — Ken Designers` : "Project not found — Ken Designers" },
        { name: "description", content: project?.description ?? "The requested project could not be found." },
        ...(project
          ? [
              { property: "og:title", content: `${project.title} — Ken Designers` },
              { property: "og:description", content: project.description },
              { property: "og:type", content: "article" },
              { property: "og:image", content: project.image },
              { name: "twitter:card", content: "summary_large_image" },
              { name: "twitter:image", content: project.image },
            ]
          : [{ name: "robots", content: "noindex" }]),
      ],
    }
  },
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
})

function ProjectPage() {
  const { content } = Route.useLoaderData()
  return (
    <main className="px-5 pb-24 pt-32 md:px-8 md:pt-40">
      <Link to="/work" className="mx-auto mb-10 flex max-w-6xl items-center gap-2 text-sm font-bold text-foreground/60 hover:text-foreground">
        <ArrowLeft className="size-4" /> All work
      </Link>
      <MarkdownContent content={content} />
    </main>
  )
}

function ProjectNotFound() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-40 text-center">
      <h1 className="display text-6xl">Project not found<span className="text-red">.</span></h1>
      <p className="mt-6 text-foreground/60">The case study may have moved. Browse all twenty projects instead.</p>
      <Link to="/work" className="mt-8 inline-block rounded-full bg-blue px-6 py-3 font-bold text-foreground">View all work</Link>
    </main>
  )
}
