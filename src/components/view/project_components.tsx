"use client"

import * as React from "react"
import Link from "next/link"
import { Apple, ExternalLink, Github, Play, Store } from "lucide-react"

import { AppTile } from "@/components/view/app-tile"
import { Button } from "@/components/ui/button"
import { projects, type Project, type ProjectKind } from "@/lib/project_data"
import { cn } from "@/lib/utils"

type Filter = "all" | ProjectKind

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "app", label: "Apps" },
  { id: "platform", label: "Platforms" },
]

export default function ProjectComponent() {
  const [filter, setFilter] = React.useState<Filter>("all")
  const shown =
    filter === "all"
      ? projects
      : projects.filter((project) => project.kind === filter)

  return (
    <section id="work" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="meta">Work</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Shipped and shipping
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-card p-1"
          >
            {filters.map((option) => {
              const selected = filter === option.id
              const count =
                option.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.kind === option.id).length
              return (
                <button
                  key={option.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(option.id)}
                  className={cn(
                    "rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] transition-colors",
                    selected
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {option.label}
                  <span className="ml-1.5 opacity-60">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  // Swap to project.technologies to show the full stack instead.
  const tags = project.highlights

  return (
    <article
      id={project.slug}
      className="group flex scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-marigold/50"
    >
      <div className="flex items-start gap-4">
        <AppTile project={project} size={52} className="h-[52px] w-[52px] shrink-0" />
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-semibold leading-tight tracking-tight">
            {project.title}
          </h3>
          <p className="meta mt-1">
            {project.platforms.join(" · ")}
            {project.inProgress ? (
              <span className="text-marigold"> · In progress</span>
            ) : null}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {tags.map((tech) => (
          <li
            key={tech}
            className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
          >
            {tech}
          </li>
        ))}
      </ul>

      {project.links ? (
        <div className="mt-auto flex flex-wrap gap-2 border-t border-border pt-5">
          {project.links.playstore ? (
            <ProjectLink href={project.links.playstore} label="Play Store">
              <Play className="h-3.5 w-3.5" />
            </ProjectLink>
          ) : null}
          {project.links.appstore ? (
            <ProjectLink href={project.links.appstore} label="App Store">
              <Apple className="h-3.5 w-3.5" />
            </ProjectLink>
          ) : null}
          {project.links.website ? (
            <ProjectLink href={project.links.website} label="Website">
              <ExternalLink className="h-3.5 w-3.5" />
            </ProjectLink>
          ) : null}
          {project.links.github ? (
            <ProjectLink href={project.links.github} label="Source">
              <Github className="h-3.5 w-3.5" />
            </ProjectLink>
          ) : null}
          {project.links.more?.map((link) => (
            <ProjectLink key={link.href} href={link.href} label={link.label}>
              <Store className="h-3.5 w-3.5" />
            </ProjectLink>
          ))}
        </div>
      ) : (
        <div className="mt-auto border-t border-border pt-5">
          <p className="meta">
            {project.inProgress ? "Not released yet" : "Private client work"}
          </p>
        </div>
      )}
    </article>
  )
}

function ProjectLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <Button
      asChild
      size="sm"
      variant="outline"
      className="h-8 rounded-full px-3 text-xs font-medium"
    >
      <Link href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="ml-1.5">{label}</span>
      </Link>
    </Button>
  )
}
