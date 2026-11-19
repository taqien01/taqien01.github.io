export type AppStatus = "live" | "in-progress" | "internal"
export type AppCategory = "All" | "Portal" | "Platform" | "Main" | "Tool"

export type DeployedWebApp = {
  id: string
  title: string
  tagline: string
  description: string
  domain: string
  path: string
  url: string
  category: "Portal" | "Platform" | "Main" | "Tool" | "Games"
  provider: "Cloudflare Pages" | "Vercel" | "AWS" | "Custom Host" | ""
  status: AppStatus
  stack: string[]
  repo?: string
}

export const deployedWebApps: DeployedWebApp[] = [
  {
    id: "portfolio",
    title: "Portfolio & Profile",
    tagline: "Personal developer home & showcase",
    description: "The main portfolio site with the interactive mobile app shelf, project catalog, and live status bar.",
    domain: "taqien01.github.io",
    path: "/",
    url: "https://taqien01.github.io",
    category: "Main",
    provider: "",
    status: "live",
    stack: [],
    repo: "https://github.com/taqien01/taqien01.github.io",
  },
  {
    id: "portfolio2",
    title: "My Bign",
    tagline: "",
    description: "Others",
    domain: "bign.my.id",
    path: "/",
    url: "https://bign.my.id",
    category: "Platform",
    provider: "",
    status: "live",
    stack: [],
    repo: "https://github.com/taqien01/bign.my.id",
  },
  {
    id: "print-job",
    title: "Print Job",
    tagline: "",
    description: "Home For Send Print Task",
    domain: "print.bign.my.id",
    path: "/",
    url: "https://print.bign.my.id",
    category: "Tool",
    provider: "",
    status: "live",
    stack: [],
  },
  {
    id: "battle-party",
    title: "Battle Party",
    tagline: "",
    description: "Play game with your movement",
    domain: "taqien.web.id",
    path: "/",
    url: "https://taqien.web.id",
    category: "Games",
    provider: "",
    status: "live",
    stack: [],
  },
  {
    id: "bign-course",
    title: "Bign Course",
    tagline: "",
    description: "Learning Path",
    domain: "course.bign.my.id",
    path: "/",
    url: "https://course.bign.my.id",
    category: "Platform",
    provider: "",
    status: "live",
    stack: [],
  },
  {
    id: "converter",
    title: "Converter",
    tagline: "",
    description: "Convert Images and Video",
    domain: "convert.taqien.id",
    path: "/",
    url: "http://convert.taqien.id/",
    category: "Tool",
    provider: "",
    status: "live",
    stack: [],
  },

]
