import Link from "next/link"
import { Github, Instagram, Linkedin, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { profile } from "@/lib/profile_data"

/** Threads has no lucide glyph — this is its mark. */
function Threads({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.291 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.223-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
    </svg>
  )
}

const socials = [
  { label: "GitHub", href: profile.social.github, Icon: Github },
  { label: "LinkedIn", href: profile.social.linkedin, Icon: Linkedin },
  { label: "Instagram", href: profile.social.instagram, Icon: Instagram },
  { label: "Threads", href: profile.social.threads, Icon: Threads },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="meta">Contact</p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Got something that needs to run on a phone?
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          Tell me what it has to do and where it has to work. I&apos;ll tell you
          what it takes to ship it — and whether I&apos;m the right person for
          it.
        </p>

        <div className="mt-8">
          <Button asChild size="lg" className="rounded-full font-medium">
            <Link href={`mailto:${profile.email}`}>
              <Mail className="mr-2 h-4 w-4" />
              {profile.email}
            </Link>
          </Button>
        </div>

        {/* Same handle everywhere, so the row says it once */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="meta mr-1">@{profile.handle} on</span>
          {socials.map(({ label, href, Icon }) => (
            <Button
              key={label}
              asChild
              variant="outline"
              className="h-9 rounded-full px-3.5 text-sm font-medium"
            >
              <Link href={href} target="_blank" rel="noopener noreferrer">
                <Icon className="mr-2 h-4 w-4" />
                {label}
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
