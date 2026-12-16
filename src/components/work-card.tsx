import { Link } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/data/projects"

export function WorkCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className="group block min-w-0"
      aria-label={`View ${project.title} case study`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-panel">
        <img
          src={project.image}
          alt={project.alt}
          width={1200}
          height={900}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
      </div>
      <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/45">
        {project.category} · {project.year}
      </p>
      <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <h3 className="min-w-0 text-xl font-extrabold tracking-tight text-foreground md:text-2xl">
          {project.title}
        </h3>
        <span className="flex size-10 items-center justify-center rounded-full bg-foreground text-background transition-transform group-hover:rotate-45">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-foreground/50">{project.description}</p>
    </Link>
  )
}
