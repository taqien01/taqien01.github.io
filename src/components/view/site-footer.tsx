import Link from "next/link"

import { profile } from "@/lib/profile_data"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 sm:px-8">
        <p className="meta">
          {profile.name} · {profile.role} · {profile.location}
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/privacy"
            className="meta transition-colors hover:text-foreground"
          >
            Privacy Policy
          </Link>
          <p className="meta">Built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
