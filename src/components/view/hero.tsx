"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowDown, Mail } from "lucide-react"

import { AppTile } from "@/components/view/app-tile"
import { Button } from "@/components/ui/button"
import { profile, stats } from "@/lib/profile_data"
import { shelfApps } from "@/lib/project_data"
import { cn } from "@/lib/utils"

export function Hero() {
  const [picked, setPicked] = React.useState<string | null>(null)
  const active = shelfApps.find((app) => app.slug === picked)

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="gridwash pointer-events-none absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:py-24">
          {/* Thesis */}
          <div className="max-w-xl animate-rise-in">
            <p className="meta flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>
                {profile.location} · {profile.timezone}
              </span>
              <span className="flex items-center gap-1.5 text-signal">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal" />
                {profile.availability}
              </span>
            </p>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
              {profile.headline}
            </h1>

            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
              {profile.bio}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full font-medium">
                <Link href="#work">
                  See the work
                  <ArrowDown className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full font-medium"
              >
                <Link href={`mailto:${profile.email}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  Email me
                </Link>
              </Button>
            </div>
          </div>

          {/* Signature: the home screen */}
          <div className="lg:w-[400px]">
            <p className="meta">Apps I&apos;ve shipped — pick one</p>

            <div
              className="mt-4 grid grid-cols-4 gap-3 sm:gap-4"
              onMouseLeave={() => setPicked(null)}
            >
              {shelfApps.map((app, index) => (
                <Link
                  key={app.slug}
                  href={`#${app.slug}`}
                  aria-label={`${app.title} — ${app.tagline}`}
                  onMouseEnter={() => setPicked(app.slug)}
                  onFocus={() => setPicked(app.slug)}
                  onBlur={() => setPicked(null)}
                  className={cn(
                    "group block animate-tile-in rounded-[24%] transition-[transform,opacity,filter] duration-300",
                    "hover:-translate-y-1 focus-visible:-translate-y-1",
                    picked && picked !== app.slug
                      ? "opacity-35 saturate-[0.4]"
                      : "opacity-100"
                  )}
                  style={{ animationDelay: `${140 + index * 45}ms` }}
                >
                  <AppTile
                    project={app}
                    size={84}
                    className="aspect-square w-full shadow-sm transition-shadow group-hover:shadow-lg"
                  />
                </Link>
              ))}
            </div>

            {/* The caption is the interaction's payoff — it never collapses */}
            <div className="mt-5 min-h-[3.5rem] border-l-2 border-marigold pl-4">
              <p className="font-display text-base font-semibold tracking-tight">
                {active ? active.title : `${shelfApps.length} apps`}
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {active
                  ? active.tagline
                  : "Field tools, wallets, couriers and marketplaces."}
              </p>
              {active ? (
                <p className="meta mt-1.5">
                  {active.platforms.join(" · ")}
                  {active.inProgress ? " · In progress" : ""}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Status bar — the facts, at the size a status bar shows them */}
      <div className="relative border-y border-border">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3.5">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-1.5">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-mono text-sm font-medium text-foreground">
                  {stat.value}
                </dd>
                <span className="meta">{stat.label}</span>
              </div>
            ))}
            <span className="meta ml-auto hidden sm:block">
              Flutter · Expo · Android · TypeScript
            </span>
          </dl>
        </div>
      </div>
    </section>
  )
}
