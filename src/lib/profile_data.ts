import { projects, shelfApps } from "@/lib/project_data"

export const profile = {
  name: "Reza Muttaqien",
  role: "Mobile Engineer",
  location: "Jakarta, ID",
  timezone: "UTC+7",
  email: "taqien01@gmail.com",
  avatar: "/child_luffy.jpg",
  headline: "I build the app on the phone, and the API behind it.",
  bio: "Seven-plus years shipping mobile software for Indonesian operators — plantations, dealerships, couriers, marketplaces. Most of it runs where the phone is the only computer on site and the network is not a given, so it has to work offline and sync later. Flutter and native Android for the older Play Store releases, Expo and React Native for the newer work, and TypeScript on Hono, SST and AWS when the backend is mine too.",
  availability: "Open to new work",
  handle: "taqien01",
  social: {
    github: "https://github.com/taqien01",
    linkedin: "https://www.linkedin.com/in/taqien01/",
    instagram: "https://www.instagram.com/taqien01/",
    threads: "https://www.threads.com/@taqien01",
  },
} as const

const storeListings = projects.filter(
  (project) => project.links?.playstore ?? project.links?.appstore
).length

export const stats = [
  { value: String(shelfApps.length), label: "Apps built" },
  { value: String(storeListings), label: "On the stores" },
  { value: String(projects.length), label: "Projects shipped" },
  { value: "7+", label: "Years" },
] as const

export const stack = [
  {
    group: "Mobile",
    note: "What ends up on the device",
    items: [
      "Flutter",
      "Dart",
      "BLoC",
      "Isar",
      "Expo",
      "Expo Router",
      "React Native",
      "Reanimated",
      "Kotlin",
      "Android SDK",
      "Offline-first sync",
    ],
  },
  {
    group: "Web",
    note: "Dashboards and consoles",
    items: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "TanStack Table",
      "Nx",
      "Turborepo",
    ],
  },
  {
    group: "APIs",
    note: "The server side",
    items: [
      "Hono",
      "Bun",
      "Node.js",
      "REST",
      "OpenAPI",
      "Zod",
      "Better Auth",
      "Cognito",
      "Beckn Protocol",
      "SQS queues",
      "Payment gateways",
    ],
  },
  {
    group: "Data",
    note: "Where it is stored and queried",
    items: [
      "SQL",
      "Postgres",
      "Neon",
      "Aurora DSQL",
      "Oracle",
      "DynamoDB",
      "OpenSearch",
      "SQLite",
      "Drizzle ORM",
      "MikroORM",
    ],
  },
  {
    group: "Cloud & delivery",
    note: "Running it, and getting it out",
    items: [
      "AWS",
      "SST",
      "AWS CDK",
      "Lambda",
      "S3",
      "Firebase",
      "EAS Build",
      "Play Console",
      "App Store Connect",
      "GitHub Actions",
      "Codemagic",
      "Playwright",
      "Sentry",
    ],
  },
] as const
