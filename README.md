# Reza Muttaqien — Portfolio

Personal portfolio for **Reza Muttaqien**, a mobile engineer in Jakarta. It's a single
page: a home screen of the apps I've shipped, the projects behind them with their real
stacks, what I work with, and how to get hold of me.

Built with Next.js App Router, TypeScript, Tailwind CSS and shadcn/ui.

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run lint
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
      stack.tsx             what I work with
      contact.tsx           how to reach me
      site-footer.tsx
  lib/
    profile_data.ts         bio, stats, stack groups
    project_data.ts         every project — the only file you edit to add work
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

Any Next.js host. Vercel:

```bash
npx vercel --prod
```
