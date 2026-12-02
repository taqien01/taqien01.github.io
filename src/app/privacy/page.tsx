import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Mail, ShieldCheck } from "lucide-react"

import { SiteFooter } from "@/components/view/site-footer"
import { SiteHeader } from "@/components/view/site-header"
import { profile } from "@/lib/profile_data"

export const metadata: Metadata = {
  title: "Privacy Policy — WebUSB Cloud Print Interceptor",
  description:
    "Privacy policy for the WebUSB Cloud Print Interceptor Chrome extension and WebUSB Cloud Print Gateway web application.",
}

const dataSummary = [
  {
    type: "Gateway Configuration",
    purpose:
      "Saves your own Firebase project keys, optional CSS label selector, and config import metadata.",
    storage: "Stored locally in chrome.storage.local on your device only.",
  },
  {
    type: "Authentication Info",
    purpose:
      "Signs you into your configured Firebase project so print jobs and host status checks belong to your account.",
    storage:
      "Sent directly to your configured Firebase Authentication project. Passwords are never saved by the extension.",
  },
  {
    type: "Shipping Label Content",
    purpose:
      "Converts shipping labels on supported awbprint pages into thermal printer commands only when you click Send labels to Cloud.",
    storage:
      "Written to your configured Firebase Firestore print_jobs collection for your own host printer to print.",
  },
  {
    type: "Host Status & Live Camera",
    purpose:
      "Optional on-demand printer readiness checks and user-initiated live camera preview between your own sender and host tabs.",
    storage:
      "Signaled via your configured Firebase Firestore; camera video streams peer-to-peer via WebRTC only while turned on.",
  },
] as const

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="relative overflow-hidden">
        <div
          aria-hidden
          className="gridwash pointer-events-none absolute inset-x-0 top-0 h-72 opacity-[0.45] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent)]"
        />

        <div className="relative mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              <span>Back to Home</span>
            </Link>

            <span className="meta inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-signal">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
              Privacy Policy
            </span>
          </div>

          <header className="mt-8 border-b border-border pb-8">
            <p className="meta">
              Chrome Extension &amp; Web Gateway · Last updated December 2, 2026
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              This policy explains how{" "}
              <strong className="font-medium text-foreground">
                WebUSB Cloud Print Interceptor
              </strong>{" "}
              (Chrome Extension) and{" "}
              <strong className="font-medium text-foreground">
                WebUSB Cloud Print Gateway
              </strong>{" "}
              (
              <a
                href="https://print.bign.my.id"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 hover:text-foreground"
              >
                print.bign.my.id
                <ExternalLink className="h-3 w-3" aria-hidden />
              </a>
              ) handle data.
            </p>
          </header>

          <article className="mt-8 space-y-8 rounded-xl border border-border bg-card p-6 sm:p-8">
            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold tracking-tight">
                1. Summary of Data Handling
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                WebUSB Cloud Print Interceptor is a bring-your-own-backend tool.
                Extension settings stay on your device, and authentication or
                print relay data is transmitted exclusively to the Firebase
                project that you configure in Settings.
              </p>

              <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-background/60">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="whitespace-nowrap px-4 py-3 font-medium text-foreground">
                        Data Type
                      </th>
                      <th className="px-4 py-3 font-medium text-foreground">
                        Purpose
                      </th>
                      <th className="px-4 py-3 font-medium text-foreground">
                        Storage &amp; Transmission
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {dataSummary.map((row) => (
                      <tr key={row.type}>
                        <td className="whitespace-nowrap px-4 py-3 align-top font-medium text-foreground">
                          {row.type}
                        </td>
                        <td className="px-4 py-3 align-top text-muted-foreground">
                          {row.purpose}
                        </td>
                        <td className="px-4 py-3 align-top text-muted-foreground">
                          {row.storage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold tracking-tight">
                2. What Data We Collect and When
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                <li>
                  <strong className="font-medium text-foreground">
                    No passive browsing collection:
                  </strong>{" "}
                  The extension activates only on supported Shopee Seller Centre
                  shipping label print URLs (
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                    awbprint
                  </code>
                  ) and never reads or collects browsing history, cookies, or
                  unrelated websites.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    User-triggered label capture:
                  </strong>{" "}
                  Shipping label PDFs or label elements are processed only when
                  you explicitly click <em>Send labels to Cloud</em>.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Credentials handling:
                  </strong>{" "}
                  Your email and password are sent directly to your configured
                  Google Firebase Authentication project when signing in or
                  registering. If you import a config file containing{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                    USER_PASSWORD
                  </code>
                  , it is used once in memory to sign in and is never saved to
                  extension storage.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    No analytics or advertising:
                  </strong>{" "}
                  The extension and web gateway do not use telemetry, tracking
                  cookies, fingerprinting, or third-party ad SDKs.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold tracking-tight">
                3. Third-Party Services
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Print job queuing, host readiness checks, and user
                authentication rely on{" "}
                <strong className="font-medium text-foreground">
                  Google Firebase
                </strong>{" "}
                using your own configured Firebase project. Google&apos;s Privacy
                Policy applies to Firebase infrastructure:{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline decoration-border underline-offset-4 hover:text-marigold"
                >
                  https://policies.google.com/privacy
                </a>
                .
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                All Chrome extension scripts and dependencies are bundled
                locally inside the extension package; no remote code is loaded
                or executed by the extension.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold tracking-tight">
                4. Data Sharing &amp; Chrome Web Store Certification
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                We do not sell, rent, or transfer user data to third parties:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                <li>User data is never sold to third parties.</li>
                <li>
                  User data is never used or transferred for purposes unrelated
                  to printing shipping labels and checking printer readiness.
                </li>
                <li>
                  User data is never used to determine creditworthiness or for
                  lending purposes.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold tracking-tight">
                5. Data Retention and Deletion
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                <li>
                  <strong className="font-medium text-foreground">
                    Local extension settings:
                  </strong>{" "}
                  Open extension Settings and click <strong>Clear</strong> to
                  erase saved Firebase keys and sign out, or uninstall the
                  extension to delete all local extension storage.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Cloud print jobs &amp; account records:
                  </strong>{" "}
                  You can delete print jobs from the web gateway dashboard or
                  delete Firestore documents and Firebase Auth users directly in
                  your own Firebase Console at any time.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold tracking-tight">
                6. Changes to This Policy
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                If data handling practices change in a future update, this page
                and its &ldquo;Last updated&rdquo; date will be revised before
                submitting the updated extension release.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold tracking-tight">
                7. Contact
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                For privacy questions, support, or deletion inquiries, contact{" "}
                {profile.name} at{" "}
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 font-medium text-foreground underline decoration-border underline-offset-4 hover:text-marigold"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden />
                  <span>{profile.email}</span>
                </a>
                .
              </p>
            </section>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
