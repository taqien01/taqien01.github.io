import Image from "next/image"
import Link from "next/link"

import { ThemeToggle } from "@/components/view/theme-toggle"
import { profile } from "@/lib/profile_data"

const sections = [
  { href: "/#work", label: "Work" },
  { href: "/#deployments", label: "Web Apps" },
  { href: "/#stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 rounded-full">
          <Image
            src={profile.avatar}
            alt=""
            width={64}
            height={64}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-border"
          />
          <span className="font-display text-[15px] font-semibold tracking-tight">
            {profile.name}
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 sm:flex">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {section.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto sm:ml-0">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
