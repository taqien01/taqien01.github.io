# Reza Muttaqien — Portfolio

Personal portfolio for **Reza Muttaqien**, a mobile engineer in Jakarta. It's a single
page: a home screen of the apps I've shipped, the projects behind them with their real
stacks, what I work with, and how to get hold of me.

Built with Next.js App Router, TypeScript, Tailwind CSS and shadcn/ui.

## Getting started

```bash
bun install
bun run dev       # http://localhost:3000
bun run build     # production build
bun run lint
```

The Bricolage Grotesque display face is fetched by `next/font/google` at build time, so
the first build needs a network connection.

## How it's put together

```
src/
  app/
    layout.tsx              fonts, metadata, theme provider
    page.tsx                section order
    globals.css             design tokens (light + dark), .meta / .tile / .gridwash
  components/
    theme-provider.tsx      next-themes wrapper
    ui/                     shadcn/ui primitives
    view/
      site-header.tsx       sticky header + theme toggle
      hero.tsx              headline, the app shelf, the status bar
      app-tile.tsx          one project as an app icon (or a monogram)
      project_components.tsx  filterable project grid
      web-apps-section.tsx    live web apps & domain path directory
      stack.tsx             what I work with
      contact.tsx           how to reach me
      site-footer.tsx
  lib/
    profile_data.ts         bio, stats, stack groups
    project_data.ts         every project — the file you edit to add work
    web_apps_data.ts        web apps on your domain — edit to update paths/apps
public/
  projects/                 square app icons, one per project
```

### Adding a project

Everything on the page is generated from `src/lib/project_data.ts`. Append an entry:

```ts
{
  slug: "new-app",              // anchor id — the shelf links to #new-app
  title: "New App",
  tagline: "One line, shown when the icon is picked out on the shelf",
  description: "A paragraph. What it does and who it's for.",
  image: "/projects/new-app.png", // square, ~512px. Omit to use the monogram tile
  imageBleed: true,             // icon already has its own background — fill the tile
  monogram: "NA",
  kind: "app",                  // "app" ships to a device, "platform" doesn't
  platforms: ["iOS", "Android"],
  highlights: ["Expo", "TypeScript"],   // the chips the cards render
  technologies: ["Expo", "Expo Router", "TypeScript", "Zustand"], // full stack, kept for reference
  onShelf: true,                // put it on the home screen in the hero
  links: { playstore: "…", appstore: "…", website: "…", github: "…" },
}
```

Cards show `highlights` — a short, plain-language list. `technologies` holds the full
stack for each project and is not rendered; to show it instead, change the one line in
`project_components.tsx`:

```ts
const tags = project.highlights   // → project.technologies
```

The counts in the status bar (apps, store listings, projects) are derived from this
array, so they can't drift out of date. A project with no `links` renders as
*Private client work* rather than a dead button.

### Adding a deployed web app

The **Web Apps on my domain** section on the home page is driven by `src/lib/web_apps_data.ts`. Add an entry to track a new deployment:

```ts
{
  id: "my-app",
  title: "App Title",
  tagline: "Short one-line description",
  description: "A sentence explaining what this portal/service does.",
  domain: "app.yourdomain.com",       // or "yourdomain.com/path"
  path: "subdomain",                  // or "/path" or "/"
  url: "https://app.yourdomain.com",
  category: "Portal",                 // "Portal" | "Platform" | "Main" | "Tool"
  provider: "Cloudflare Pages",       // "Cloudflare Pages" | "Vercel" | "AWS"
  status: "live",                     // "live" | "in-progress" | "internal"
  stack: ["Next.js", "TypeScript"],
}
```

The home page provides filter tabs, a direct copy-URL button, an external launch link, and a toggle between card grid and table views.

## Design notes

The hero is a home screen. Every app is drawn as a real icon on its own light tile;
hovering one dims the rest and names it below. That's the one bold move — everything
around it stays quiet.

- **Type** — Bricolage Grotesque for display, Geist Sans for body, Geist Mono for
  anything the machine knows (platforms, counts, labels).
- **Colour** — ink blue-black ground with a marigold accent and a teal signal dot for
  live status. Both themes are defined as HSL tokens in `globals.css`; dark is the
  default and the toggle persists.
- **Motion** — a staggered reveal on the shelf and hover lifts. Nothing else, and all of
  it is disabled under `prefers-reduced-motion`.

## Deploy

Any Next.js host.

### Vercel

```bash
bunx vercel --prod
```

### Cloudflare

#### Option 1: Cloudflare Workers with Static Assets (Recommended for Custom Domains)

Uses `wrangler.jsonc` so your configuration and custom domain stay in git:

1. Ensure [`wrangler.jsonc`](file:///Users/Shared/Development/taqien01/wrangler.jsonc) is configured in your project root:
   ```jsonc
   {
     "$schema": "node_modules/wrangler/config-schema.json",
     "name": "portfolio",
     "compatibility_date": "2024-11-01",
     "assets": {
       "directory": "./out"
     },
     "routes": [
       { "pattern": "yourdomain.com", "custom_domain": true },
       { "pattern": "www.yourdomain.com", "custom_domain": true }
     ]
   }
   ```

2. Build and deploy:
   ```bash
   bun run build
   bunx wrangler deploy
   ```

#### Option 2: Cloudflare Pages

##### Via Wrangler CLI
```bash
bun run build
bunx wrangler pages deploy out
```

##### Via Git Integration (Dashboard)
1. In [Cloudflare Dashboard](https://dash.cloudflare.com/), go to **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
2. Configure build settings:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `bun run build`
   - **Build output directory**: `out`

> **Note on OpenNext vs. next-on-pages**:
> Cloudflare officially recommends **OpenNext (`@opennextjs/cloudflare`)** instead of the legacy `@cloudflare/next-on-pages`. However, because this portfolio is **100% static** (`output: "export"`), you do **not** need OpenNext or any adapter—deploying pure static files directly via `wrangler deploy` or `wrangler pages deploy out` is faster, simpler, and runs entirely on Cloudflare's global CDN edge.

## Deployed Web Apps & Domain Directory

A reference guide and memory log for all web applications deployed under the custom domain, tracking their paths, source repositories, and routing setups.

### App Registry (Memory Sheet)

| Application | Domain / Path | Repo / Source Path | Host | Type | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Portfolio (This Site)** | `https://taqien01.vercel.app` (or custom domain root) | `taqien01/taqien01.github.io` | Cloudflare Pages / Vercel | Root (`/`) | Main portfolio & landing |
| *Example Subdomain App* | `https://app.yourdomain.com` | `username/repo-name` | Cloudflare Pages | Subdomain | Dedicated standalone app |
| *Example Subpath App* | `https://yourdomain.com/tools` | `username/tools-repo` | Cloudflare Pages / Worker | Subpath (`/tools`) | Uses `basePath: '/tools'` |

> **Tip**: Keep this table updated whenever shipping a new web app, tool, or demo so you always have a quick memory reference for URLs, repo paths, and hosting targets.

### Routing & Path Configuration Guide

#### 1. Subdomain Routing (e.g. `app.yourdomain.com`)
Best for independent web applications with separate codebases or frameworks:

1. Deploy the project to its own Cloudflare Pages or Vercel instance.
2. Go to **Cloudflare Dashboard** → **Workers & Pages** → *Your Project* → **Custom domains**.
3. Add the subdomain (e.g., `app.yourdomain.com`). Cloudflare manages the DNS CNAME record and SSL certificate automatically.

#### 2. Subpath Routing on the Same Domain (e.g. `yourdomain.com/app`)
Best for serving micro-frontends, docs, or utility tools under a single unified domain without creating new subdomains:

- **Configure `basePath` in the sub-app's `next.config.ts`**:
  ```ts
  import type { NextConfig } from "next";

  const nextConfig: NextConfig = {
    basePath: "/app",
    // assetPrefix: "/app", // uncomment if needed for static asset hosting
  };

  export default nextConfig;
  ```

- **Route traffic in Cloudflare**:
  - **Cloudflare Worker Reverse Proxy**: Route `yourdomain.com/app*` to your sub-app's Pages URL (`https://sub-app.pages.dev`).
  - **Next.js Rewrites (if hosted together or using Edge/Node runtime)**:
    ```ts
    // In root project's next.config.ts
    async rewrites() {
      return [
        {
          source: "/app/:path*",
          destination: "https://sub-app.pages.dev/app/:path*",
        },
      ];
    }
    ```

### Deployment & Domain Checklist
- [ ] **DNS CNAME**: Target `<project>.pages.dev` or `<alias>.vercel-dns.com` with Proxy status enabled (Orange Cloud) on Cloudflare.
- [ ] **SSL/TLS Mode**: Ensure encryption is set to **Full (Strict)** under Cloudflare SSL/TLS settings.
- [ ] **Custom Domain Binding**: Verify the domain/subdomain shows **Active** in Cloudflare Pages / Vercel dashboard.
- [ ] **Static Assets / Base Path**: Verify all scripts, fonts, and images load with the correct prefix when using subpaths.
