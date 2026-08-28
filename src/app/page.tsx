import Contact from "@/components/view/contact"
import { Hero } from "@/components/view/hero"
import ProjectComponent from "@/components/view/project_components"
import { SiteFooter } from "@/components/view/site-footer"
import { SiteHeader } from "@/components/view/site-header"
import { Stack } from "@/components/view/stack"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <ProjectComponent />
        <Stack />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
