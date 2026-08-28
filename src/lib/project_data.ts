export type ProjectKind = "app" | "platform"

export type Project = {
  /** Stable id — used for shelf ↔ card linking and as the React key. */
  slug: string
  title: string
  /** One line, shown when the app is picked out on the shelf. */
  tagline: string
  description: string
  /** Square app icon. Falls back to the monogram tile when absent. */
  image?: string
  /** Icon that already carries its own background — fill the tile edge to edge. */
  imageBleed?: boolean
  /** Two letters, drawn when there is no icon. */
  monogram: string
  kind: ProjectKind
  /** Where it actually runs. */
  platforms: string[]
  /** The plain-language version — what the cards render. */
  highlights: string[]
  /** Everything it's actually built on. Kept for reference, not rendered. */
  technologies: string[]
  /** Apps that ship to a device sit on the home-screen shelf. */
  onShelf?: boolean
  /** Not in production yet — labelled honestly. */
  inProgress?: boolean
  links?: {
    playstore?: string
    appstore?: string
    website?: string
    github?: string
    /** Anything else worth opening — a seller portal, an operator console. */
    more?: { label: string; href: string }[]
  }
}

export const projects: Project[] = [
  {
    slug: "moto4u",
    title: "Moto4U",
    tagline: "Service cards and warranty for 55+ motorcycle dealers",
    description:
      "Digital ecosystem for PT Benelli Motor Indonesia, replacing the paper free-service card (KSG) and warranty book. Owners book and track service from the app; dealers and HQ work the same records from the web. Includes an OEM parts fiche — tap a number on an exploded drawing to get the part and its price. Runs three brands: Benelli, Morbidelli and Benda.",
    image: "/projects/moto4u.png",
    imageBleed: true,
    monogram: "M4",
    kind: "app",
    platforms: ["iOS", "Android", "Web"],
    highlights: [
      "Expo",
      "React Native",
      "Next.js",
      "TypeScript",
      "AWS",
      "Postgres",
      "Push notifications",
    ],
    technologies: [
      "Expo",
      "Expo Router",
      "React Native",
      "TypeScript",
      "Next.js",
      "Hono",
      "Zod OpenAPI",
      "Drizzle ORM",
      "Neon Postgres",
      "AWS Cognito",
      "S3",
      "SES",
      "SST",
      "Turborepo",
      "Bun",
      "MapLibre",
      "Firebase Crashlytics",
      "Expo Push",
      "Serwist PWA",
      "Zustand",
    ],
    onShelf: true,
    links: {
      appstore: "https://apps.apple.com/id/app/moto4u/id6775842624",
      playstore:
        "https://play.google.com/store/apps/details?id=id.moto4u.android",
      website: "https://moto4u.id",
    },
  },
  {
    slug: "iigce",
    title: "IIGCE",
    tagline: "Badges, check-in and rundowns for a geothermal convention",
    description:
      "Event platform for the Indonesia International Geothermal Convention & Exhibition. Handles attendee records and QR badges, on-site check-in, session rundowns, sponsor tiers and an interactive booth floorplan — an organiser dashboard, a public site, and an attendee app that all read the same API.",
    image: "/projects/iigce.png",
    monogram: "IG",
    kind: "app",
    platforms: ["iOS", "Android", "Web"],
    highlights: [
      "Expo",
      "React Native",
      "Next.js",
      "TypeScript",
      "AWS",
      "Postgres",
      "Midtrans",
      "QR check-in",
    ],
    technologies: [
      "Nx",
      "Next.js",
      "React",
      "TypeScript",
      "Expo",
      "React Native",
      "NativeWind",
      "Hono",
      "MikroORM",
      "Aurora DSQL",
      "AWS CDK",
      "SST",
      "Cognito",
      "Midtrans",
      "Payload CMS",
      "TanStack Query",
      "FlashList",
      "Konva",
      "MapLibre",
      "Playwright",
    ],
    onShelf: true,
    links: {
      website: "https://www.iigce.com",
      playstore:
        "https://play.google.com/store/apps/details?id=com.iigce.event.app",
      appstore: "https://apps.apple.com/us/app/iigce/id6760189423",
    },
  },
  {
    slug: "bkm",
    title: "BKM Report",
    tagline: "Field reporting that keeps working with no signal",
    description:
      "Data collection for palm oil field teams. Surveyors record blocks, photograph findings and pair Bluetooth scales in places with no coverage; everything queues locally and syncs when the phone finds a network again. Offline-first from the storage layer up.",
    image: "/projects/bkm.png",
    monogram: "BK",
    kind: "app",
    platforms: ["iOS", "Android"],
    highlights: [
      "Flutter",
      "Dart",
      "Offline-first",
      "AWS",
      "Firebase",
      "Bluetooth",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "BLoC",
      "Isar",
      "Offline-first",
      "AWS Amplify",
      "Cognito",
      "S3",
      "Firebase",
      "Bluetooth LE",
      "WorkManager",
      "Sentry",
      "go_router",
      "Freezed",
    ],
    onShelf: true,
    links: {
      playstore:
        "https://play.google.com/store/apps/details?id=com.bagubagu.bkmreport&hl=id",
      website: "https://www.pohonpintar.com",
    },
  },
  {
    slug: "cocoride",
    title: "Cocoride",
    tagline: "Rent an e-motorcycle by the minute",
    description:
      "Electric motorcycle rental for city and rural riders. Find a bike, unlock it, ride, and pay in the app — built to keep the rental flow short enough that the journey stays the point.",
    image: "/projects/cocoride.png",
    monogram: "CR",
    kind: "app",
    platforms: ["iOS", "Android"],
    highlights: ["Flutter", "Dart", "AWS", "Firebase", "Payments", "Maps"],
    technologies: [
      "Flutter",
      "Dart",
      "AWS",
      "Firebase",
      "Cloud Messaging",
      "Payments",
      "REST API",
    ],
    onShelf: true,
    links: {
      appstore: "https://apps.apple.com/id/app/cocoride/id1666563465",
      playstore: "https://play.google.com/store/apps/details?id=id.cocoride.app",
      website: "https://www.cocoride.id",
    },
  },
  {
    slug: "myjne",
    title: "My JNE",
    tagline: "Track parcels and check rates for Indonesia's courier",
    description:
      "The official app of PT Tiki Jalur Nugraha Ekakurir (JNE). Track shipments, check delivery rates, and follow packages automatically by phone number, with JNE Loyalty Card benefits for frequent senders.",
    image: "/projects/myjne.png",
    monogram: "JN",
    kind: "app",
    platforms: ["Android", "iOS"],
    highlights: ["Kotlin", "Firebase", "REST API"],
    technologies: ["Kotlin", "Firebase", "REST API"],
    onShelf: true,
    links: {
      appstore: "https://apps.apple.com/id/app/my-jne/id1447606780",
      playstore:
        "https://play.google.com/store/apps/details?id=com.indivara.jneone&hl=id",
      website: "https://www.jne.co.id/myjne-id",
    },
  },
  {
    slug: "raya",
    title: "Raya",
    tagline: "The marketplace that outgrew the white-label shell",
    description:
      "Raya Indonesia's marketplace, split out of the shared codebase once its design diverged too far to stay a brand flag. Buyers browse, order and review; sellers run listings, orders and withdrawals behind one login. Push tokens register against both the buyer and seller APIs, and it ships with its own storefront and seller portal on the web.",
    image: "/projects/raya.png",
    imageBleed: true,
    monogram: "RY",
    kind: "app",
    platforms: ["iOS", "Android", "Web"],
    highlights: [
      "Expo",
      "React Native",
      "TypeScript",
      "Web app",
      "Sign in with Apple",
      "QRIS",
      "Push notifications",
    ],
    technologies: [
      "Expo",
      "Expo Router",
      "React Native",
      "TypeScript",
      "Better Auth",
      "Sign in with Apple",
      "Expo Notifications",
      "Zustand",
      "Vite",
      "TanStack Router",
      "TanStack Query",
      "shadcn/ui",
      "Leaflet",
      "QRIS",
      "Virtual Account",
      "Beckn Protocol",
      "EAS Update",
    ],
    onShelf: true,
    links: {
      playstore:
        "https://play.google.com/store/apps/details?id=com.bagubagu.raya",
      appstore: "https://apps.apple.com/id/app/raya-market/id6793770079",
      website: "https://rayaindonesia.id",
      more: [
        { label: "Seller portal", href: "https://seller.rayaindonesia.com" },
      ],
    },
  },
  {
    slug: "apindomart",
    title: "ApindoMart",
    tagline: "A marketplace for the Indonesian employers' association",
    description:
      "The APINDO brand of the white-label marketplace app, and the one that made it to both stores. Members browse and order; sellers manage listings and payouts from their own portal. Same Expo codebase as Pasar Sapa, a different brand entry — its own palette, wordmark, permission copy and bundle id.",
    image: "/projects/apindomart.png",
    monogram: "AM",
    kind: "app",
    platforms: ["iOS", "Android", "Web"],
    highlights: [
      "Expo",
      "React Native",
      "TypeScript",
      "Sign in with Apple",
      "QRIS",
      "Push notifications",
    ],
    technologies: [
      "Expo",
      "Expo Router",
      "React Native",
      "TypeScript",
      "Better Auth",
      "Sign in with Apple",
      "Zustand",
      "Expo Notifications",
      "EAS Update",
      "QRIS",
      "Virtual Account",
      "Beckn Protocol",
    ],
    onShelf: true,
    links: {
      playstore:
        "https://play.google.com/store/apps/details?id=com.bagubagu.apindomart",
      appstore:
        "https://apps.apple.com/id/app/apindomart-by-apindo/id6796370434",
      website: "https://apindomart.com",
      more: [{ label: "Seller portal", href: "https://seller.apindomart.com" }],
    },
  },
  {
    slug: "pasarsapa",
    title: "Pasar Sapa",
    tagline: "One codebase, a marketplace per brand",
    description:
      "The SMESCO brand of a white-label marketplace app. Name, icons, theme, scheme and bundle id all resolve from a brand registry at build time, so one Expo codebase produces a different shop per client. Buyer and seller flows run against a live Beckn/ONDC network.",
    image: "/projects/pasarsapa.png",
    monogram: "PS",
    kind: "app",
    platforms: ["iOS", "Android"],
    highlights: [
      "Expo",
      "React Native",
      "TypeScript",
      "White-label",
      "QRIS",
      "Push notifications",
    ],
    technologies: [
      "Expo",
      "Expo Router",
      "React Native",
      "TypeScript",
      "Better Auth",
      "Sign in with Apple",
      "Zustand",
      "Expo Notifications",
      "EAS Update",
      "QRIS",
      "Virtual Account",
      "Beckn Protocol",
    ],
    onShelf: true,
    links: {
      website: "https://smescommerce.id",
    },
  },
  {
    slug: "nftone",
    title: "NFTOne",
    tagline: "A gallery that walks traditional artists into NFTs",
    description:
      "NFTOne brings artists and NFT collectors into the same room. Curated shows put work in front of collectors in cities with strong urban art scenes, and the app is the on-ramp for traditional artists stepping into the NFT space for the first time.",
    image: "/projects/nftone.webp",
    monogram: "NF",
    kind: "app",
    platforms: ["iOS", "Android"],
    highlights: ["Flutter", "Dart", "AWS", "REST API"],
    technologies: ["Flutter", "Dart", "AWS", "REST API"],
    onShelf: true,
    links: {
      playstore:
        "https://play.google.com/store/apps/details?id=io.nftone.mobile&hl=id",
      website: "https://www.nftone.io",
    },
  },
  {
    slug: "rupicash",
    title: "RUPICASH",
    tagline: "A wallet for people leaving cash behind",
    description:
      "A digital wallet built for the step from cash to digital payments — top up, pay, and transfer without the ceremony, aimed at people making that move for the first time.",
    image: "/projects/rupicash.png",
    monogram: "RC",
    kind: "app",
    platforms: ["Android"],
    highlights: ["Kotlin", "Firebase", "Payments"],
    technologies: ["Kotlin", "Firebase", "Payments", "REST API"],
    onShelf: true,
    links: {
      playstore:
        "https://play.google.com/store/apps/details?id=id.rupicash.rupicash",
      website: "https://rupi.id",
    },
  },
  {
    slug: "otori",
    title: "Otori",
    tagline: "Live temperature and humidity from field sensors",
    description:
      "Monitoring for temperature, humidity and other environmental readings streamed from installed IoT devices — the readings arrive on the phone as they land, so nobody has to be standing next to the sensor.",
    image: "/projects/otori.png",
    monogram: "OT",
    kind: "app",
    platforms: ["Android", "iOS"],
    highlights: ["Flutter", "Dart", "Firebase", "IoT"],
    technologies: ["Flutter", "Dart", "Firebase", "IoT", "REST API"],
    onShelf: true,
    links: {
      playstore:
        "https://play.google.com/store/apps/details?id=id.nonelab.introapp",
      appstore: "https://apps.apple.com/sa/app/otori/id6796743058",
      website: "https://otori.id",
    },
  },
  {
    slug: "smescommerce",
    title: "SMEScommerce",
    tagline: "A working Beckn network — buyer side, seller side, discovery",
    description:
      "An open-commerce network implementing the Beckn protocol end to end: buyer platform, seller platform and discovery service, plus auth, payments and logistics gateways. Beckn callbacks land on per-service SQS queues so the work survives the Lambda freeze after the ACK, retries, then falls to a monitored dead-letter queue.",
    monogram: "SC",
    kind: "platform",
    platforms: ["Web", "API"],
    highlights: [
      "TypeScript",
      "Hono",
      "AWS",
      "Postgres",
      "Xendit",
      "Doku",
      "QRIS",
      "Logistics",
    ],
    technologies: [
      "TypeScript",
      "Bun",
      "Hono",
      "SST",
      "AWS Lambda",
      "SQS",
      "Drizzle ORM",
      "Neon Postgres",
      "Better Auth",
      "Beckn Protocol",
      "TanStack Router",
      "Turborepo",
      "Xendit",
      "Doku",
      "QRIS",
      "Virtual Account",
      "SNAP",
      "Biteship",
    ],
    links: {
      website: "https://smescommerce.id",
      more: [
        { label: "Seller portal", href: "https://seller.smescommerce.id" },
        { label: "Discovery", href: "https://discover.smescommerce.id" },
      ],
    },
  },
  {
    slug: "one-mangrove",
    title: "One Mangrove",
    tagline: "Fund a mangrove, get the certificate as an NFT",
    description:
      "Contribution and NFT ticketing for mangrove restoration projects. Takes card payments in USD and Indonesian rails in IDR, mints the contribution to a wallet, and pushes new contributions to everyone watching the page over a WebSocket.",
    image: "/projects/onemangrove.png",
    monogram: "OM",
    kind: "platform",
    platforms: ["Web"],
    highlights: [
      "Next.js",
      "TypeScript",
      "Stripe",
      "Xendit",
      "AWS",
      "Real-time",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Stripe",
      "Stripe Connect",
      "Xendit",
      "Stytch",
      "WebSocket",
      "DynamoDB",
      "SST",
      "AWS",
      "CloudFront",
      "Turborepo",
      "Playwright",
      "Vitest",
    ],
    links: {
      website: "https://onemangrove.com",
    },
  },
]

export const shelfApps = projects.filter((project) => project.onShelf)
