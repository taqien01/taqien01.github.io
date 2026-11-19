import Contact from "@/components/view/contact"
import { Hero } from "@/components/view/hero"
import ProjectComponent from "@/components/view/project_components"
import { SiteFooter } from "@/components/view/site-footer"
import { SiteHeader } from "@/components/view/site-header"
import { Stack } from "@/components/view/stack"
import { WebAppsSection } from "@/components/view/web-apps-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <ProjectComponent />
        <WebAppsSection />
        <Stack />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
