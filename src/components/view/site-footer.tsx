import { profile } from "@/lib/profile_data"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 sm:px-8">
        <p className="meta">
          {profile.name} · {profile.role} · {profile.location}
        </p>
        <p className="meta">Built with Next.js and Tailwind CSS</p>
      </div>
    </footer>
  )
}
