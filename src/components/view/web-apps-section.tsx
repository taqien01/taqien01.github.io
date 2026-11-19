"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight, Check, Copy, ExternalLink, Globe, LayoutGrid, Table as TableIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { deployedWebApps, type DeployedWebApp, type AppCategory } from "@/lib/web_apps_data"
import { cn } from "@/lib/utils"

const categories: { id: AppCategory; label: string }[] = [
  { id: "All", label: "All Apps" },
  { id: "Portal", label: "Portals" },
  { id: "Platform", label: "Platforms" },
  { id: "Main", label: "Main" },
]

export function WebAppsSection() {
  const [activeCategory, setActiveCategory] = React.useState<AppCategory>("All")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [copiedId, setCopiedId] = React.useState<string | null>(null)

  const filteredApps = React.useMemo(() => {
    if (activeCategory === "All") return deployedWebApps
    return deployedWebApps.filter((app) => app.category === activeCategory)
  }, [activeCategory])

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => {
      setCopiedId(null)
    }, 2000)
  }

  return (
    <section id="deployments" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="meta">Deployments</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Web apps on my domain
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              A quick memory index and path guide for web applications, client consoles, and micro-platforms deployed across my domains and subpaths.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Toggle */}
            <div className="flex items-center rounded-full border border-border bg-card p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full transition-colors",
                  viewMode === "grid"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                aria-label="Table view"
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full transition-colors",
                  viewMode === "table"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <TableIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter web applications"
              className="flex flex-wrap items-center gap-1 rounded-full border border-border bg-card p-1"
            >
              {categories.map((cat) => {
                const selected = activeCategory === cat.id
                const count =
                  cat.id === "All"
                    ? deployedWebApps.length
                    : deployedWebApps.filter((a) => a.category === cat.id).length

                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "rounded-full px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] transition-colors",
                      selected
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {cat.label}
                    <span className="ml-1 opacity-60">{count}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Content Views */}
        {viewMode === "grid" ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map((app) => (
              <AppCard
                key={app.id}
                app={app}
                isCopied={copiedId === app.id}
                onCopy={() => copyToClipboard(app.id, app.url)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    <th className="px-5 py-3.5">Application</th>
                    <th className="px-5 py-3.5">Domain / Path</th>
                    <th className="px-5 py-3.5">Provider</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredApps.map((app) => (
                    <tr key={app.id} className="transition-colors hover:bg-muted/20">
                      <td className="px-5 py-4">
                        <div className="font-semibold text-foreground">{app.title}</div>
                        <div className="text-xs text-muted-foreground">{app.tagline}</div>
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-foreground">
                        <span className="rounded bg-muted px-2 py-1 text-muted-foreground">
                          {app.domain}
                          {app.path !== "subdomain" && app.path !== "/" ? app.path : ""}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground">
                          {app.provider}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => copyToClipboard(app.id, app.url)}
                            title="Copy URL"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
                          >
                            {copiedId === app.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <Button asChild size="sm" variant="outline" className="h-8 rounded-lg px-2.5 text-xs">
                            <Link href={app.url} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span className="sr-only">Open</span>
                            </Link>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Memory Footer Tip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border/60 bg-muted/30 px-5 py-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-marigold" />
            <span>
              All applications route via SSL/TLS Full Strict mode under custom DNS configurations.
            </span>
          </div>
          <span className="font-mono text-[11px]">
            To add new apps: edit <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">src/lib/web_apps_data.ts</code>
          </span>
        </div>
      </div>
    </section>
  )
}

function AppCard({
  app,
  isCopied,
  onCopy,
}: {
  app: DeployedWebApp
  isCopied: boolean
  onCopy: () => void
}) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all hover:border-marigold/50 hover:shadow-sm">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between gap-2">
          <StatusBadge status={app.status} />
          <span className="font-mono text-[11px] text-muted-foreground">
            {app.provider}
          </span>
        </div>

        {/* Title & Tagline */}
        <div className="mt-3">
          <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
            {app.title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground leading-snug">
            {app.description}
          </p>
        </div>

        {/* Domain & Path Banner (Memory Anchor) */}
        <div className="mt-4 flex items-center justify-between rounded-lg border border-border/80 bg-background/80 px-3 py-2">
          <div className="flex items-center gap-2 overflow-hidden">
            <Globe className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <code className="truncate font-mono text-xs text-foreground font-medium">
              {app.domain}
            </code>
          </div>
          <button
            type="button"
            onClick={onCopy}
            title={isCopied ? "Copied!" : "Copy URL"}
            className="ml-2 inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {isCopied ? (
              <>
                <Check className="h-3 w-3 text-emerald-500" />
                <span className="text-emerald-500">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Tech Stack Chips */}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {app.stack.map((item) => (
            <li
              key={item}
              className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Card Footer Actions */}
      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <span className="rounded bg-muted/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {app.category}
        </span>
        <Button asChild size="sm" variant="outline" className="h-8 rounded-full px-3 text-xs font-medium">
          <Link href={app.url} target="_blank" rel="noopener noreferrer">
            <span>Launch App</span>
            <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>
    </article>
  )
}

function StatusBadge({ status }: { status: DeployedWebApp["status"] }) {
  if (status === "live") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        Live
      </span>
    )
  }

  if (status === "in-progress") {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-500">
        <span className="h-2 w-2 rounded-full bg-amber-500" />
        In Progress
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
      <span className="h-2 w-2 rounded-full bg-muted-foreground" />
      Internal
    </span>
  )
}
